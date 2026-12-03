// CRUD tb_barang
// CREATE = POST
// READ = GET
// UPDATE = PUT / PATCH
// DELETE = DELETE


// ini buat fungsi (tradisional function) ini yang biasa kita pake 
//async function GET(){

//}
import { prisma } from "@/lib/prisma";
// import { nextAnalyze } from "next/dist/cli/next-analyze";
import { NextRequest, NextResponse } from "next/server";

// buat fungsi (arrow function) read (get) data
export const GET = async() => {
    // ambil data tb_barang
    const barang = await prisma.tb_barang.findMany()

    //jika barang tidak ditemukan
    if (barang.length === 0 )
    {
        return NextResponse.json({
        success: false,
        message: "Data barang tidak ditemukan",
        data: null,
        meta: {
            code: 404,
            total: barang.length,
        },
    });
    }
    // jika barang ditemukan


    // tampilkan hasil respon
    return NextResponse.json({
        success: true,
        message: "Data barang berhasil di ambil",
        data: barang,
        meta: {
            code: 200,
            total: barang.length
        }
    });
    // return NextResponse.json(barang)
};

// buat fungsi untuk simpan data barang (post)
export const POST = async(request : NextRequest) => {
// inisialisasi data untuk (request)
const body = await request.json();

// cek kode barang ada atau tidak
const check = await prisma.tb_barang.findUnique({
        where: {
            kode: body.kode,
        },
});

// jika kode barang sudah ada
if(check)
{
    return NextResponse.json({
    success: false,
    message: "Data barang gagal disimpan! (Kode barang sudah ada!)",
    meta: {
        code: 409,
    }, 
}, {status: 409 });
}

// jika kode barang belum ada


    // simpan data
    const save = await prisma.tb_barang.create({
        data : {
            kode : body.kode,
            nama : body.nama,
            harga : body.harga,
            stok : body.stok,
            keterangan : body.keterangan,
        },
    });

// tampilkan hasil respon
return NextResponse.json({
    success: true,
    message: "Data barang berhasil disimpan",
    data: save,
    meta: {
        code: 201,
    }, 
}, {status: 201},
);
};