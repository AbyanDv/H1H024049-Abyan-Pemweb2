package repository_test

import (
	"testing"

	"latihan-fiber/internal/repository"
)

func TestFilterMahasiswa(t *testing.T) {
	filter := repository.FilterMahasiswa{
		Cari:       "budi",
		Angkatan:   2025,
		Halaman:    1,
		PerHalaman: 10,
	}

	if filter.Cari != "budi" || filter.Angkatan != 2025 {
		t.Fatalf("filter tidak sesuai: %+v", filter)
	}
}
