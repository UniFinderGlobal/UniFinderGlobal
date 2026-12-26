const SUPABASE_URL = "[https://fcuvccgoiemiihawykcy.supabase.co](https://fcuvccgoiemiihawykcy.supabase.co)";
const SUPABASE_KEY = "sb_publishable_jfnKpnxIgLZVdSyVlaWw-Q_nuG5O-69";

const sb =
  window.supabase && typeof window.supabase.createClient === "function"
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

window.UniFinderCloud = {
  isReady() {
    return Boolean(sb);
  },
  async getUser() {
    if (!sb) return null;
    const { data, error } = await sb.auth.getUser();
    if (error) return null;
    return data.user || null;
  },
  async signIn(email, password) {
    if (!sb) return { error: new Error("SDK-ul Supabase nu s-a încărcat.") };
    return sb.auth.signInWithPassword({ email, password });
  },
  async signUp(email, password) {
    if (!sb) return { error: new Error("SDK-ul Supabase nu s-a încărcat.") };
    return sb.auth.signUp({ email, password });
  },
  async signOut() {
    if (!sb) return { error: null };
    return sb.auth.signOut();
  },
  async getProfile() {
    if (!sb) return null;
    const user = await this.getUser();
    if (!user) return null;
    const { data } = await sb
      .from("profiles")
      .select("id, email, role")
      .eq("id", user.id)
      .single();
    return data;
  },
  async saveVariant(variantKey, variantData) {
    if (!sb) return { error: new Error("SDK-ul Supabase nu s-a încărcat.") };
    const user = await this.getUser();
    if (!user) return { error: new Error("Not authenticated") };
    return sb.from("saved_variants").upsert(
      {
        user_id: user.id,
        variant_key: variantKey,
        variant_data: variantData,
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id,variant_key" }
    );
  },
  async deleteVariant(variantKey) {
    if (!sb) return { error: new Error("SDK-ul Supabase nu s-a încărcat.") };
    const user = await this.getUser();
    if (!user) return { error: new Error("Not authenticated") };
    return sb
      .from("saved_variants")
      .delete()
      .eq("user_id", user.id)
      .eq("variant_key", variantKey);
  },
  async loadVariants() {
    if (!sb) return [];
    const user = await this.getUser();
    if (!user) return [];
    const { data } = await sb
      .from("saved_variants")
      .select("variant_key, variant_data, updated_at")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });
    return data || [];
  },
  async submitQuiz(answers, resultsSummary, countries = []) {
    if (!sb) return { error: new Error("SDK-ul Supabase nu s-a încărcat.") };
    const user = await this.getUser();
    return sb.from("quiz_submissions").insert({
      user_id: user ? user.id : null,
      answers,
      results_summary: resultsSummary,
      countries
    });
  },
  async adminGetSubmissions() {
    if (!sb) throw new Error("SDK-ul Supabase nu s-a încărcat.");
    const user = await this.getUser();
    if (!user) throw new Error("Trebuie să fii autentificat.");
    const profile = await this.getProfile();
    if (profile?.role !== "admin") throw new Error("Acces permis doar administratorilor.");

    const { data, error } = await sb
      .from("quiz_submissions")
      .select("id, user_id, answers, countries, results_summary, submitted_at")
      .order("submitted_at", { ascending: false })
      .limit(200);
    if (error) throw error;
    return data || [];
  }
};
