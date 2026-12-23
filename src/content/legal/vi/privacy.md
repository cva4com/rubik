---
title: Chính sách riêng tư
description: >-
  Rubik A4 lưu gì, trang có thể kết nối tới dịch vụ bên thứ ba nào, và quyền của
  bạn.
summary: >-
  Không có tài khoản. Google Analytics dùng cookie để đếm lượt truy cập. Thành tích Timer, tiến độ học, theme và ngôn ngữ chỉ lưu trong trình duyệt của bạn.
updatedDate: 2026-12-23
i18n:
  source: en
  sourceHash: 5cc7cb683e1ead82
  machine: true
  reviewed: false
  translatedAt: '2026-12-23'
  model: claude-opus-5-6
---

Đây là bản mẫu viết cho một website tĩnh nhỏ, phi thương mại. Đây không phải tư vấn pháp lý; nếu bạn vận hành một bản Rubik A4 cho tổ chức, hãy nhờ luật sư kiểm tra.

## Ai vận hành trang này

Rubik A4 là dự án cá nhân, đăng trên GitHub Pages từ kho [cva4com/Rubik](https://github.com/cva4com/Rubik). Không có công ty đứng sau và không có cơ sở dữ liệu người dùng. Cách liên hệ: xem trang [Liên hệ](../../contact/).

## Dữ liệu lưu trên máy bạn

Trang không có tài khoản và không có máy chủ riêng. Mọi thứ dưới đây chỉ lưu trong trình duyệt của bạn (localStorage và bộ nhớ đệm của service worker). Không có gì được gửi về cho chúng tôi.

| Nội dung                                     | Mục đích                             | Khoá                       |
| -------------------------------------------- | ------------------------------------ | -------------------------- |
| Theme sáng hoặc tối                          | Nhớ lựa chọn của bạn                 | `rubik-a4:theme`           |
| Ngôn ngữ                                     | Mở trang đúng ngôn ngữ               | `rubik-a4:locale`          |
| Phiên và thành tích Timer                    | Thống kê (ao5, ao12, tốt nhất)       | `rubik-a4:timer`           |
| Bài hướng dẫn, thuật toán đã đánh dấu đã học | Hiện tiến độ                         | `rubik-a4:learned`         |
| Khu vực mua sắm                              | Hiện cửa hàng ở khu vực của bạn trước | `rubik-a4:shop-region`     |
| Trang và file đã mở, trang Chơi và Timer     | Dùng khi mất mạng (chế độ ứng dụng)  | Cache Storage `rubik-a4-*` |

Bạn xoá được bất cứ lúc nào: trang Timer có nút xoá phiên, và phần cài đặt trình duyệt có thể xoá toàn bộ dữ liệu của trang này.

## Dịch vụ bên thứ ba

Một số tính năng tải nội dung từ công ty khác. Khi đó họ nhận địa chỉ IP và thông tin trình duyệt thông thường của bạn, và chính sách riêng tư của họ được áp dụng.

- **Lưu trữ trang — GitHub Pages (GitHub, Inc.).** Mỗi lượt truy cập do GitHub phục vụ; GitHub có thể lưu nhật ký kỹ thuật, kể cả địa chỉ IP, vì mục đích bảo mật.
- **Video — YouTube (Google).** Trang Video và trang chủ hiện ảnh xem trước tải từ `i.ytimg.com`. Trình phát (chế độ tăng cường quyền riêng tư, `youtube-nocookie.com`) chỉ tải khi bạn bấm phát; từ lúc đó YouTube có thể lưu dữ liệu trong trình duyệt của bạn.
- **Bình luận — giscus và GitHub Discussions.** Khung bình luận cuối bài hướng dẫn hoặc bài viết tải từ `giscus.app` khi bạn cuộn tới. Đọc không cần tài khoản; muốn viết thì đăng nhập GitHub ngay trong khung đó.
- **Bộ đếm người đang online — Cloudflare Workers.** Khi bộ đếm hiện ở header, trình duyệt giữ một kết nối WebSocket tới bộ đếm nhỏ của chúng tôi chạy trên Cloudflare Workers (Cloudflare, Inc.). Bộ đếm chỉ đếm số kết nối đang mở và gửi lại con số đó. Không có gì được lưu, không đặt cookie hay mã định danh nào. Như mọi yêu cầu web, Cloudflare thấy địa chỉ IP của bạn để chuyển kết nối. Kết nối đóng khi bạn rời trang, hoặc sau 5 phút ở tab chạy nền.
- **Thống kê — Google Analytics (Google).** Mỗi trang báo lượt xem cho Google Analytics để chúng tôi biết trang nào được đọc. Google nhận địa chỉ IP, địa chỉ trang và thông tin trình duyệt thông thường của bạn, đồng thời đặt cookie (xem bên dưới). Chúng tôi chỉ thấy báo cáo tổng hợp.

Rubik A4 không dùng mạng quảng cáo hay pixel theo dõi. Phông chữ và các mã chạy còn lại được phục vụ từ chính trang này, không qua CDN bên thứ ba.

## Mua sắm và link affiliate

Link sản phẩm mở website của cửa hàng bên thứ ba. Một số link có thể mang mã affiliate; khi đó cửa hàng biết lượt truy cập đến từ Rubik A4. Những gì bạn làm trên trang cửa hàng do chính sách của cửa hàng đó điều chỉnh. Xem [Công bố affiliate](../affiliate/).

## Cookie

Google Analytics đặt cookie `_ga` và `_ga_*`, lưu tối đa 2 năm, để phân biệt các lượt truy cập. Bạn có thể chặn hoặc xoá chúng trong cài đặt trình duyệt; trang vẫn dùng được bình thường. Các dịch vụ bên thứ ba khác ở trên chỉ có thể dùng cookie hoặc bộ nhớ tương tự sau khi bạn chủ động dùng (bấm phát video, đăng nhập để bình luận).

## Quyền của bạn

Vì chúng tôi không thu thập dữ liệu cá nhân ở phía mình, thường không có gì để chúng tôi cung cấp, sửa hay xoá cho bạn — dữ liệu liệt kê ở trên nằm trên thiết bị của bạn và do bạn kiểm soát. Tuỳ nơi bạn sống, các luật như GDPR (EU/Anh), PDPA (Singapore), hoặc Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP của Việt Nam trao cho bạn các quyền đối với dữ liệu cá nhân; với dữ liệu do GitHub, Google hay cửa hàng nắm giữ, hãy liên hệ công ty đó. Câu hỏi về trang này: xem [Liên hệ](../../contact/).

## Trẻ em

Trang phù hợp mọi lứa tuổi và không hỏi thông tin cá nhân. Bình luận cần tài khoản GitHub, vốn có độ tuổi tối thiểu riêng.

## Thay đổi

Khi chính sách thay đổi, ngày cập nhật ở đầu trang cũng thay đổi. Toàn bộ lịch sử sửa đổi công khai trong kho mã.
