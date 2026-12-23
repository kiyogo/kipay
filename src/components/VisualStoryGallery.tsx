export function VisualStoryGallery() {
  return (
    <section id="khong-gian" className="relative bg-[#F6F4EF] pt-16 pb-24 lg:mt-10 lg:pt-20 lg:pb-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Tall portrait photo breaking UPWARD across the white/sand boundary */}
          <div className="min-w-0 lg:col-span-5 lg:-mt-28">
            <div className="overflow-hidden rounded-[32px] shadow-[0_28px_60px_-24px_rgba(17,19,24,0.22)]">
              <img
                src="/images/photo-cafe-laptop.jpg"
                alt="Không gian quầy cà phê hiện đại"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-6">
              <h3 className="text-xl font-bold text-[#111318]">Tại quầy</h3>
              <p className="mt-1.5 text-sm text-[#5C6270]">
                Quét VietQR trực tiếp, tiền về thẳng tài khoản chủ quán.
              </p>
            </div>
          </div>

          {/* Right: Asymmetric staggered editorial column */}
          <div className="min-w-0 space-y-14 lg:col-span-7 lg:pt-6">
            <div>
              <h2 className="max-w-lg text-3xl font-extrabold tracking-tight text-[#111318] sm:text-4xl lg:leading-[1.12]">
                Một chuẩn QR duy nhất.
                <span className="block text-[#7E8492]">Dùng từ quầy đến website.</span>
              </h2>
            </div>

            {/* Wide retail photo */}
            <div>
              <div className="overflow-hidden rounded-[32px] shadow-[0_24px_55px_-24px_rgba(17,19,24,0.2)]">
                <img
                  src="/images/photo-boutique.jpg"
                  alt="Không gian cửa hàng bán lẻ"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <h3 className="text-xl font-bold text-[#111318]">Cửa hàng &amp; Bán lẻ</h3>
                <p className="text-sm text-[#5C6270]">
                  Giảm thao tác chụp màn hình biên lai thủ công.
                </p>
              </div>
            </div>

            {/* Staggered lower photo with floating real bank marks */}
            <div className="grid items-center gap-8 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <h3 className="text-xl font-bold text-[#111318]">Không qua ví trung gian</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C6270]">
                  Giao dịch chuyển khoản nhanh NAPAS 247 đi thẳng giữa ngân hàng người mua và người
                  bán.
                </p>
              </div>

              <div className="relative sm:col-span-7">
                <div className="overflow-hidden rounded-[28px] shadow-[0_22px_50px_-22px_rgba(17,19,24,0.2)]">
                  <img
                    src="/images/photo-cafe-warm.jpg"
                    alt="Khách hàng và quán cà phê sử dụng thanh toán số"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-4 flex items-center gap-3.5 rounded-full bg-white px-4 py-2.5 shadow-lg">
                  <img src="/logos/banks/tcb.png" alt="Techcombank" className="h-5 w-auto object-contain" />
                  <img src="/logos/banks/vpb.png" alt="VPBank" className="h-5 w-auto object-contain" />
                  <img src="/logos/banks/tpb.png" alt="TPBank" className="h-5 w-auto object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
