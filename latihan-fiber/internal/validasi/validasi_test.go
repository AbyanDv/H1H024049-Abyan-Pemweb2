package validasi_test

import (
	"testing"

	"latihan-fiber/internal/validasi"
)

type dataUji struct {
	Nama  string `validate:"required"`
	Email string `validate:"email"`
}

func TestPeriksa(t *testing.T) {
	if galat := validasi.Periksa(dataUji{}); len(galat) == 0 {
		t.Fatal("data kosong seharusnya tidak valid")
	}

	if galat := validasi.Periksa(dataUji{Nama: "Budi", Email: "budi@example.com"}); galat != nil {
		t.Fatalf("data valid justru gagal: %+v", galat)
	}
}
