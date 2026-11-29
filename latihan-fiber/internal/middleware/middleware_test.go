package middleware_test

import (
	"net/http/httptest"
	"testing"

	"latihan-fiber/internal/middleware"

	"github.com/gofiber/fiber/v3"
)

func TestKunciApi(t *testing.T) {
	app := fiber.New()
	app.Use(middleware.KunciApi("rahasia"))
	app.Get("/", func(c fiber.Ctx) error {
		return c.SendStatus(fiber.StatusOK)
	})

	tanpaKunci, err := app.Test(httptest.NewRequest("GET", "/", nil))
	if err != nil {
		t.Fatal(err)
	}
	if tanpaKunci.StatusCode != fiber.StatusUnauthorized {
		t.Fatalf("tanpa kunci = %d", tanpaKunci.StatusCode)
	}

	denganKunci := httptest.NewRequest("GET", "/", nil)
	denganKunci.Header.Set("X-Api-Key", "rahasia")
	respons, err := app.Test(denganKunci)
	if err != nil {
		t.Fatal(err)
	}
	if respons.StatusCode != fiber.StatusOK {
		t.Fatalf("dengan kunci = %d", respons.StatusCode)
	}
}
