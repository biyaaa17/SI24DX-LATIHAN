"use client"

import axios from 'axios';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

// buat interface untuk field dan datatype
interface Barang{
  id: number,
  kode: string,
  nama: string,
  harga: number,
  stok: number
}


export default function ViewPage() {
  // buat usestate untuk menyimpan data API barang (GET)
  // formula
  // barang >> output
  // setBarang >> input
  const [barang, setBarang] = useState<Barang[]>([]);


  // buat useEffect
  useEffect(() => {
  // buat arrow function untuk ambil data barang
  const getBarang = async () => {
    // tampilkan API (GET) barang
    const response = await axios.get("http://localhost:3000/api/barang");
    //  tampilkan output dalam console
    // console.log(response.data.data);
    // simpan kedalam state setBarang
    setBarang(response.data.data)
  };



  
      //  panggil fungsi getBarang
  getBarang();
  },[]);

  // buat fungsi untuk format rupiah//
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      // style: "currency",
      // currency: "IDR",
    }).format(angka);
  };

  return ( 
  <> 
  <div className="text-xl font-bold">Tampil Data Barang lagi dong</div>

  {/* buat tombol untuk tambah data */}
  <div className="my-5 lg:text-right md:text-left text-center">
    {/* <a href="./add" className="btn btn-active btn-secondary">Tambah Data</a> */}
    <Link href="./add" className="btn btn-active btn-secondary sm:w-auto w-full">Tambah Data</Link>
  </div>
  
  <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr className="text-slate-700 text-center ">
        <th>Kode</th>
        <th>Nama</th>
        <th>Harga (rp)</th>
        <th>Stok</th>
      </tr>
    </thead>
    <tbody>
      {/* tampilkan data barang dari state setBarang */}
      {
        barang.map((item)=>(
          <tr key={item.id}className="hover:bg-amber-100">
            <td className="text-center w-[5%]">{item.kode}</td>
            <td className="w-[80%]">{item.nama}</td>
            <td className="text-right w-[10%]">{formatRupiah(item.harga)}</td>
            <td className="text-center w-[5%]">{item.stok}</td>
          </tr>
        ))}
    
    </tbody>
  </table>
</div>


  </>
  );
 
}