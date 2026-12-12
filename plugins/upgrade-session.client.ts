// Run before route middleware so an existing session survives the first
// page load after the server switches to HttpOnly cookies.
export default defineNuxtPlugin(async () => {
    const session = useToken();
    const legacy = useCookie<string | null>("token");
    if (session.value || !legacy.value) return;

    const api = useRuntimeConfig().public.apiUrl;
    const endpoint = new URL(api + "/auth/check", location.origin);
    if (endpoint.origin !== location.origin) return;

    try {
        const result = await $fetch<{ token?: string }>(endpoint.href, {
            headers: {
                Authorization: "Bearer " + legacy.value,
                "X-VideoCMS-Session": "cookie",
            },
            retry: false,
        });
        if (result.token?.startsWith("csrf_")) session.value = result.token;
    } catch (error: any) {
        // Leave the cookie intact on network errors so the next load can retry.
        if (error?.response?.status === 403) legacy.value = null;
    }
});
