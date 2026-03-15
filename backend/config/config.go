package config

import "os"

var JWTSecret = []byte(getEnv("JWT_SECRET", "thaibev-super-secret-jwt-key-2024"))

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}
