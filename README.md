# UniFinder Global

Platformă statică de consiliere vocațională pentru elevii de clasa a XI-a și a XII-a, găzduită pe Vercel, cu catalog de programe universitare, burse, calendar de admitere și sincronizare cloud prin Supabase.

## Ce include
- **Chestionar & recomandări (`js/app.js`, `js/data-core.js`, `js/data-extensions.js`):** estimarea șanselor de admitere, costului de trai, recuperării investiției și compararea programelor salvate.
- **Autentificare & stocare cloud (`js/supabase-sync.js`):** conturi de utilizator, salvarea variantelor (`saved_variants`) și trimiterea completărilor (`quiz_submissions`).
- **Control acces & administrare:** profiluri în `profiles` (cu rol `admin`), politici RLS + funcția `public.is_admin()` și panou/pagină dedicată pentru export CSV.
