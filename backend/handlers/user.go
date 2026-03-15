package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// GET /api/me  (protected)
func GetMe(c *gin.Context) {
	username := c.GetString("username")
	userID, _ := c.Get("user_id")

	c.JSON(http.StatusOK, gin.H{
		"user_id":  userID,
		"username": username,
	})
}
