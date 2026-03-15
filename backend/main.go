package main

import (
	"log"
	"thaibev/database"
	"thaibev/handlers"
	"thaibev/middleware"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	// Init DB
	database.InitDB()

	r := gin.Default()

	// CORS — allow Angular dev server
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:4200"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	// ── Public routes ──────────────────────────────────────────────────────
	api := r.Group("/api")
	{
		api.POST("/register", handlers.Register)
		api.POST("/login", handlers.Login)
	}

	// ── Protected routes (JWT required) ───────────────────────────────────
	protected := r.Group("/api")
	protected.Use(middleware.JWTAuth())
	{
		protected.GET("/me", handlers.GetMe)
	}

	log.Println("🚀 Server running on http://localhost:8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatal("Server failed to start:", err)
	}
}
