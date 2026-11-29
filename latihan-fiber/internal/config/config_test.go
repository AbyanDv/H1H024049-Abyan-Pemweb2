package config_test

import (
	"testing"

	"latihan-fiber/internal/config"
)

func TestMuatMembacaLingkungan(t *testing.T) {
	t.Setenv("APP_NAME", "Uji Konfigurasi")

	konf := config.Muat()
	if konf.NamaAplikasi != "Uji Konfigurasi" {
		t.Fatalf("nama aplikasi = %q", konf.NamaAplikasi)
	}
}
