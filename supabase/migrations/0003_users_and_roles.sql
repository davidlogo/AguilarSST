-- ==============================================================================
-- 0003_users_and_roles.sql
-- ==============================================================================
-- Dominio 2: Usuarios y Roles
-- Define la gestión de acceso, roles y permisos de los usuarios en la plataforma.
-- ==============================================================================

-- 1. TABLAS DEL DOMINIO
-- ==============================================================================

-- 1.1. Usuarios (Users)
-- Extiende la tabla auth.users de Supabase
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    avatar_url TEXT,
    document_type identity_document_type,
    document_number VARCHAR(50),
    phone VARCHAR(50),
    status entity_status DEFAULT 'active',
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- 1.2. Roles (Roles)
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_system_role BOOLEAN DEFAULT false, -- Roles predefinidos (admin, manager) que no se pueden borrar
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.3. Permisos (Permissions)
-- Catálogo estático de permisos posibles en el sistema
CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(100) NOT NULL UNIQUE, -- ej: 'employees.read', 'documents.write'
    module VARCHAR(100) NOT NULL,      -- ej: 'employees', 'documents'
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 1.4. Permisos por Rol (Role Permissions)
CREATE TABLE role_permissions (
    role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
    permission_id UUID REFERENCES permissions(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (role_id, permission_id)
);

-- 1.5. Roles por Usuario (User Roles)
CREATE TABLE user_roles (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    PRIMARY KEY (user_id, role_id)
);


-- 2. ÍNDICES
-- ==============================================================================
CREATE INDEX idx_users_company_id ON users(company_id);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_roles_company_id ON roles(company_id);
CREATE INDEX idx_permissions_code ON permissions(code);

-- 3. TRIGGERS DE ACTUALIZACIÓN
-- ==============================================================================
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_roles_updated_at BEFORE UPDATE ON roles FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER update_permissions_updated_at BEFORE UPDATE ON permissions FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- 4. FUNCIÓN PARA MANEJO DE NUEVOS USUARIOS DE AUTH
-- ==============================================================================
-- Esta función crea el registro en `public.users` cuando alguien se registra en `auth.users`
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, company_id)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'Usuario SG-SST'),
    (NEW.raw_user_meta_data->>'company_id')::UUID -- Requiere que al invitar/crear se pase el company_id
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 5. POLÍTICAS DE SEGURIDAD RLS (Row Level Security) MULTI-TENANT
-- ==============================================================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_roles ENABLE ROW LEVEL SECURITY;

-- 5.0. Permisos (Catálogo Global): Cualquier usuario puede leer
CREATE POLICY "Permitir lectura global de permisos" ON permissions
  FOR SELECT USING (true);

-- 5.1. Usuarios: Pueden ver usuarios de su misma empresa
CREATE POLICY "Usuarios ven su propia empresa" ON users
  FOR SELECT USING (
    company_id = (SELECT company_id FROM users WHERE id = auth.uid())
  );

-- 5.2. Empresas: Solo usuarios de la misma empresa pueden ver su empresa
CREATE POLICY "Empresas visibles para sus empleados" ON companies
  FOR SELECT USING (
    id = (SELECT company_id FROM users WHERE id = auth.uid())
  );

-- (Se aplicarán políticas similares al resto de tablas que tienen company_id)
