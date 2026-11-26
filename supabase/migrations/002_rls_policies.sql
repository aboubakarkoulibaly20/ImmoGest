-- IMMOGEST - 002_rls_policies.sql
-- Politiques de sécurité au niveau des lignes (Row Level Security - RLS)

-- Activation RLS sur toutes les tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE owners ENABLE ROW LEVEL SECURITY;
ALTER TABLE buildings ENABLE ROW LEVEL SECURITY;
ALTER TABLE floors ENABLE ROW LEVEL SECURITY;
ALTER TABLE apartments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE leases ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Fonctions utilitaires d'authentification
CREATE OR REPLACE FUNCTION get_auth_role()
RETURNS user_role AS $$
    SELECT role FROM profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_auth_owner_id()
RETURNS UUID AS $$
    SELECT id FROM owners WHERE profile_id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_auth_tenant_id()
RETURNS UUID AS $$
    SELECT id FROM tenants WHERE profile_id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- 1. Profiles
CREATE POLICY "Public profile view" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "Admins full access on profiles" ON profiles FOR ALL USING (get_auth_role() = 'admin');

-- 2. Owners
CREATE POLICY "Owners can view own profile" ON owners FOR SELECT USING (profile_id = auth.uid() OR get_auth_role() = 'admin');
CREATE POLICY "Owners can update own record" ON owners FOR UPDATE USING (profile_id = auth.uid() OR get_auth_role() = 'admin');
CREATE POLICY "Admins full access on owners" ON owners FOR ALL USING (get_auth_role() = 'admin');

-- 3. Buildings
CREATE POLICY "Public can view buildings of available apartments" ON buildings FOR SELECT USING (true);
CREATE POLICY "Owners manage their buildings" ON buildings FOR ALL USING (owner_id = get_auth_owner_id() OR get_auth_role() = 'admin');

-- 4. Floors
CREATE POLICY "Floors readable by anyone" ON floors FOR SELECT USING (true);
CREATE POLICY "Owners manage their floors" ON floors FOR ALL USING (
    building_id IN (SELECT id FROM buildings WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);

-- 5. Apartments
CREATE POLICY "Public can view available apartments" ON apartments FOR SELECT USING (
    status = 'available' OR building_id IN (SELECT id FROM buildings WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage their apartments" ON apartments FOR ALL USING (
    building_id IN (SELECT id FROM buildings WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);

-- 6. Tenants
CREATE POLICY "Tenants view own profile" ON tenants FOR SELECT USING (
    profile_id = auth.uid() OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners view their tenants" ON tenants FOR SELECT USING (
    id IN (SELECT tenant_id FROM leases WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage their tenants" ON tenants FOR ALL USING (
    id IN (SELECT tenant_id FROM leases WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);

-- 7. Leases
CREATE POLICY "Tenants view their leases" ON leases FOR SELECT USING (
    tenant_id = get_auth_tenant_id() OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage their leases" ON leases FOR ALL USING (
    owner_id = get_auth_owner_id() OR get_auth_role() = 'admin'
);

-- 8. Payments
CREATE POLICY "Tenants view their payments" ON payments FOR SELECT USING (
    tenant_id = get_auth_tenant_id() OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage their payments" ON payments FOR ALL USING (
    owner_id = get_auth_owner_id() OR get_auth_role() = 'admin'
);

-- 9. Receipts
CREATE POLICY "Tenants view their receipts" ON receipts FOR SELECT USING (
    lease_id IN (SELECT id FROM leases WHERE tenant_id = get_auth_tenant_id()) OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage their receipts" ON receipts FOR ALL USING (
    lease_id IN (SELECT id FROM leases WHERE owner_id = get_auth_owner_id()) OR get_auth_role() = 'admin'
);

-- 10. Notifications
CREATE POLICY "Users manage own notifications" ON notifications FOR ALL USING (user_id = auth.uid());

-- 11. Conversations
CREATE POLICY "Participants view conversations" ON conversations FOR SELECT USING (
    owner_id = get_auth_owner_id() OR tenant_id = get_auth_tenant_id() OR get_auth_role() = 'admin'
);
CREATE POLICY "Participants insert conversations" ON conversations FOR INSERT WITH CHECK (
    owner_id = get_auth_owner_id() OR tenant_id = get_auth_tenant_id() OR get_auth_role() = 'admin'
);

-- 12. Messages
CREATE POLICY "Conversation participants view messages" ON messages FOR SELECT USING (
    conversation_id IN (SELECT id FROM conversations WHERE owner_id = get_auth_owner_id() OR tenant_id = get_auth_tenant_id())
    OR get_auth_role() = 'admin'
);
CREATE POLICY "Sender insert messages" ON messages FOR INSERT WITH CHECK (sender_id = auth.uid());

-- 13. Maintenance Requests
CREATE POLICY "Tenants view and create maintenance" ON maintenance_requests FOR ALL USING (
    tenant_id = get_auth_tenant_id() OR owner_id = get_auth_owner_id() OR get_auth_role() = 'admin'
);

-- 14. Documents
CREATE POLICY "Tenants view their documents" ON documents FOR SELECT USING (
    tenant_id = get_auth_tenant_id() OR owner_id = get_auth_owner_id() OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners manage documents" ON documents FOR ALL USING (
    owner_id = get_auth_owner_id() OR get_auth_role() = 'admin'
);

-- 15. Rental Inquiries
CREATE POLICY "Anyone can submit inquiry" ON rental_inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Owners view inquiries for their apartments" ON rental_inquiries FOR SELECT USING (
    apartment_id IN (SELECT id FROM apartments WHERE building_id IN (SELECT id FROM buildings WHERE owner_id = get_auth_owner_id()))
    OR get_auth_role() = 'admin'
);
CREATE POLICY "Owners update inquiry status" ON rental_inquiries FOR UPDATE USING (
    apartment_id IN (SELECT id FROM apartments WHERE building_id IN (SELECT id FROM buildings WHERE owner_id = get_auth_owner_id()))
    OR get_auth_role() = 'admin'
);

-- 16. Audit Logs
CREATE POLICY "Admins view audit logs" ON audit_logs FOR SELECT USING (get_auth_role() = 'admin');
CREATE POLICY "System insert audit logs" ON audit_logs FOR INSERT WITH CHECK (true);
