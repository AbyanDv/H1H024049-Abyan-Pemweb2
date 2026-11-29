package auth_test

import (
	"testing"

	"latihan-fiber/internal/auth"
)

func TestTokenBolakBalik(t *testing.T) {
	token, err := auth.TerbitkanToken(7, "admin", "rahasia", 5)
	if err != nil {
		t.Fatal(err)
	}

	klaim, err := auth.PeriksaToken(token, "rahasia")
	if err != nil {
		t.Fatal(err)
	}
	if klaim.Subject != "7" || klaim.Peran != "admin" {
		t.Fatalf("klaim tidak sesuai: %+v", klaim)
	}
}
