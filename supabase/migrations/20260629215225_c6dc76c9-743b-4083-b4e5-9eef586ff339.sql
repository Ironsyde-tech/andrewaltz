
-- App roles infra
CREATE TYPE public.app_role AS ENUM ('admin', 'editor', 'user');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins manage roles" ON public.user_roles FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Consultation requests (public can submit; admins read)
CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  jurisdiction text,
  matter_type text,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.consultation_requests TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.consultation_requests TO authenticated;
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit consultations" ON public.consultation_requests FOR INSERT TO anon, authenticated WITH CHECK (
  char_length(full_name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 255
  AND char_length(message) BETWEEN 1 AND 4000
);
CREATE POLICY "Admins read consultations" ON public.consultation_requests FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update consultations" ON public.consultation_requests FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete consultations" ON public.consultation_requests FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Newsletter subscribers
CREATE TABLE public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  unsubscribed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.newsletter_subscribers TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can subscribe" ON public.newsletter_subscribers FOR INSERT TO anon, authenticated WITH CHECK (char_length(email) BETWEEN 3 AND 255);
CREATE POLICY "Admins read subscribers" ON public.newsletter_subscribers FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update subscribers" ON public.newsletter_subscribers FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete subscribers" ON public.newsletter_subscribers FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Insights posts (public read published; admins/editors manage)
CREATE TABLE public.insights_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL,
  cover_url text,
  body_md text NOT NULL,
  author text NOT NULL DEFAULT 'Andre Waltz',
  tags text[] NOT NULL DEFAULT '{}',
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.insights_posts TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.insights_posts TO authenticated;
GRANT ALL ON public.insights_posts TO service_role;
ALTER TABLE public.insights_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads published insights" ON public.insights_posts FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "Editors read all insights" ON public.insights_posts FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Editors insert insights" ON public.insights_posts FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Editors update insights" ON public.insights_posts FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'editor'));
CREATE POLICY "Admins delete insights" ON public.insights_posts FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER trg_insights_updated BEFORE UPDATE ON public.insights_posts FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seed three insight posts so the page has content immediately
INSERT INTO public.insights_posts (slug, title, excerpt, body_md, tags, published, published_at, cover_url) VALUES
('cross-border-insolvency-uncitral', 'Cross-Border Insolvency Under the UNCITRAL Model Law',
 'How Australian courts coordinate multi-jurisdictional insolvency proceedings — and what foreign creditors need to know.',
 E'## Coordinating proceedings across jurisdictions\n\nThe UNCITRAL Model Law on Cross-Border Insolvency, enacted in Australia through the Cross-Border Insolvency Act 2008, provides the framework for cooperation between Australian courts and foreign representatives.\n\nForeign main proceedings recognised under the Model Law trigger an automatic stay on enforcement and grant the foreign representative standing to act in Australia. We coordinate with overseas counsel to align timelines, share evidence, and avoid duplicative litigation.\n\n## Practical guidance for creditors\n\n- File proofs of debt in the recognised jurisdiction within local deadlines.\n- Confirm whether the foreign proceeding is "main" or "non-main" — the relief available differs materially.\n- Preserve evidence of cross-border transactions: contracts, invoices, correspondence, and bank records.',
 ARRAY['Insolvency','Cross-border','UNCITRAL'], true, now(),
 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80'),
('safe-harbour-corporations-act', 'Safe Harbour Under the Corporations Act 2001',
 'Directors of distressed companies have a narrow but powerful defence — provided they act early and on advice.',
 E'## What safe harbour does\n\nSection 588GA of the Corporations Act 2001 protects directors from personal liability for insolvent trading where they develop a course of action reasonably likely to lead to a better outcome than immediate administration or liquidation.\n\n## What directors must do\n\n- Engage an appropriately qualified adviser early.\n- Maintain proper books and records.\n- Pay employee entitlements (including superannuation) as they fall due.\n- Comply with tax reporting obligations.\n\nFailure on any of these limbs forfeits the protection. We work with directors and their accountants to document the restructuring plan, monitor execution, and pivot to formal insolvency if the strategy stops being reasonably likely to succeed.',
 ARRAY['Corporate','Restructuring','Directors'], true, now() - interval '7 days',
 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80'),
('debt-recovery-australia-overseas', 'Recovering Debts Across Australia and Overseas',
 'A staged approach to commercial debt recovery — from letters of demand to international enforcement.',
 E'## Letters of demand and statutory demands\n\nMost commercial debts resolve before litigation when the demand is calibrated to the debtor''s circumstances. For corporate debtors, a statutory demand under section 459E of the Corporations Act is a powerful pre-litigation tool — but only where the debt is undisputed and exceeds the statutory minimum.\n\n## Cross-border enforcement\n\nForeign judgments are enforceable in Australia under the Foreign Judgments Act 1991 for designated countries, or by common-law action elsewhere. Conversely, Australian judgments can be registered and enforced abroad through reciprocal arrangements.\n\n## Asset tracing\n\nWhere a debtor has dissipated or hidden assets, we coordinate forensic accountants and overseas counsel to trace and recover funds — including freezing orders, Mareva injunctions, and norwich pharmacal disclosure.',
 ARRAY['Debt recovery','Litigation','Enforcement'], true, now() - interval '21 days',
 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80');
