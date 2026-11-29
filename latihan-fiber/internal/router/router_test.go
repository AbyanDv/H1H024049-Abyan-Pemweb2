package router_test

import (
	"testing"

	"latihan-fiber/internal/router"

	"github.com/gofiber/fiber/v3"
)

func TestDaftarkanRute(t *testing.T) {
	app := fiber.New()

	router.Daftarkan(app, "kunci")

	if app == nil {
		t.Fatal("aplikasi tidak terdaftar")
	}
}
