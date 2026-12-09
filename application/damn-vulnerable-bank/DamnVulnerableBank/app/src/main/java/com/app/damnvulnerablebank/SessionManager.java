package com.app.damnvulnerablebank;

public final class SessionManager {
    private static volatile String accessToken;

    private SessionManager() {}

    public static void save(String token) {
        accessToken = token;
    }

    public static String getToken() {
        return accessToken;
    }

    public static boolean isLoggedIn() {
        return accessToken != null && !accessToken.isEmpty();
    }

    public static void clear() {
        accessToken = null;
    }
}
