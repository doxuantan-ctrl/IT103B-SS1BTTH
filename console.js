let nameBook = prompt("Nhập tên sách: ")
let nameTacGia = prompt("Nhập tên tác giả:")
let dateBook = Number(prompt("Nhập năm xuất bản: "))
let dateYear = Number(prompt("Nhập năm hiện tại: "))
let moneyBook = Number(prompt("Nhập số tiền cuốn sách: "))
let soLuongNhapKho = Number(prompt("Số lượng nhập kho của cuốn sách là: "))



let nameBookToUpperCase = nameBook.trim().toUpperCase()
let nameTacGiaToUpperCase = nameTacGia.toUpperCase()
let soNgauNhien = Math.floor(Math.random()*100) + 1


let idBook = `${nameBookToUpperCase.slice(0,4)}${dateBook}${soNgauNhien}`


let tuoiCuaSach = dateYear - dateBook
let result = moneyBook * soLuongNhapKho

console.log("---Phiếu nhập kho---")
console.log(`ID SÁCH: ${idBook}`)
console.log(`Tên sách: ${nameBookToUpperCase}`)
console.log(`Tác giả: ${nameTacGiaToUpperCase}`)
console.log(`Năm xuất bản: ${dateBook}`)
console.log(`Tuổi của sách: ${tuoiCuaSach}`)
console.log(`Tổng giá trị: ${result}`)
