const hitungTotal = function (jenisFilm, membership, jumlahTiket, umur, tanggal) {
    let hargaTiket = 0

    // jenisfilm
    if(jenisFilm === 'regular') {
        hargaTiket = 35000
    } else if (jenisFilm === 'imax') {
        hargaTiket = 50000
    } else if (jenisFilm === '4dx') {
        hargaTiket = 70000
    }

    let total = hargaTiket * jumlahTiket

    const hari = new Date(tanggal).getDay()
    const isWeekend = hari === 0 || hari === 6

    // weekend
    if(isWeekend) {
        total += total * 0.1
    }

    // membership
    if(membership === 'member') {
        total -= total * 0.05
    }

    if (umur <= 12) {
        total -= total * 0.2
    }

    return {
        total,
        hargaTiket,
        isWeekend
    }
}

const handleBayar = function () {
    const nama = document.getElementById('nama').value
    const umur = Number(document.getElementById('umur').value)
    const jenisFilm = document.getElementById('jenisFilm').value
    const tanggal = document.getElementById('tanggal').value
    const jumlahTiket = Number(document.getElementById('jumlahTiket').value)
    const membership = document.getElementById('membership').value

    if(!nama || !umur || !jenisFilm || !tanggal || !jumlahTiket || !membership) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Isi semua data terlebih dahulu'
        })
        return
    }

    const hasil = hitungTotal (
        jenisFilm,
        membership,
        jumlahTiket,
        umur,
        tanggal
    )

    const rupiah = new Intl.NumberFormat('id-ID')
    

       Swal.fire({
        icon: 'success',
        title: '🎟️ Booking berhasil',
        html: `
        <div style="text-align: left; margin-left: 20px; line-height: 1.6;">
            <p><b>Nama:</b> &nbsp; ${nama}</p>
            <p><b>Studio:</b> &nbsp; ${jenisFilm.toUpperCase()}</p>
            <p><b>Jumlah Tiket:</b> &nbsp; ${jumlahTiket}</p>
            <p><b>Membership:</b> &nbsp; ${membership}</p>
            <p><b>Weekend:</b> &nbsp; ${hasil.isWeekend ? 'Ya' : 'tidak'}</p>
            <hr>
            <h3 style="margin-top: 15px;">
                💰 Total Bayar: Rp ${rupiah.format(Math.round(hasil.total))}
            </h3>
        </div>`
    })
}