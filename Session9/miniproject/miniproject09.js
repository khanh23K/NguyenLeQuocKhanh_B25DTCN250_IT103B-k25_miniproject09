let names = ["Bánh mì", "Sữa", "Nước ngọt"];
let prices = [150, 200, 1000];
let stocks = [50, 30, 100];
let choice;
const displayMenu=()=>{
     choice+=prompt=(
        `1.Lọc sản phẩm cao cấp (>500)
        2.Kiểm định trạng thái dữ liệu (Hết hàng/Giá sàn)
        3.Phân tích giá trị vốn hóa (Tổng tài sản)
        4.Triển khai chiến dịch chiết khấu (Giảm 10%)
        5.Truy vấn sản phẩm theo từ khóa
        6.Báo cáo tình trạng tồn kho
        7.Thoát chương trình
`);
}
let filterGoods=(listGoods)=>{
    for(let i=0;i<names.length;i++){
        if(prices[i]>500){
            alert(`Danh sách sản phẩm cung cấp>500:${names[i]}`);
        }else{
            alert("Khong có sản phẩm nào>500");
        }
    }
};


do{
    switch (choice) {
        case 1:
            filterGoods(names);
            break;
        case 2:
            //em ko làm được :(((
            break;
        case 3:
            let tongGiaTri = 0;
            for (let i = 0; i < giaSanPham.length; i++) {
            tongGiaTri = tongGiaTri + giaSanPham[i] * tonKho[i];
        };
        alert("Tổng giá trị tài sản hiện có trong kho: " + tongGiaTri.toLocaleString() + " USD");
            break;
        case 4:
            for (let i = 0; i < giaSanPham.length; i++) {
            giaSanPham[i] = giaSanPham[i] * 0.9;
             }
            alert("Đã cập nhật giảm giá 10% cho toàn bộ sản phẩm!");
            break;
        case 5:
            //em ko làm được :(((
            break;
        case 6:
            //em ko làm được :(((
            break;
        default:
            break;
    }
}while(choice!=7);
