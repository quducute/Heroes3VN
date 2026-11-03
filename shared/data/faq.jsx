import { P, B, A, Code, PageLink, I, Lines } from "@ui";

export const FAQ_SEARCH = "Tìm theo câu hỏi hoặc nội dung trả lời";

export const FAQ_ITEMS = [
  {
    id: "windows-7",
    q: "Tại sao lại cần Windows 10/11 trong khi Heroes 3 là game cũ, Windows 7 có chơi được không?",
    a: (
      <P>
        Đối với <B>Heroes 3 Complete</B> và <B>HD Patch</B> (<B>HoMM3 HD Mod</B>
        ) thì Windows 7 vẫn chạy được, nhưng với các phiên bản sau này như{" "}
        <B>HotA</B> và <B>ERA</B> thì chúng đều dùng những thư viện mới, trong
        đó có một số thư viện không còn được hỗ trợ trên Windows 7. Windows 7 đã
        bị Microsoft ngừng hỗ trợ từ lâu nên rất hay phát sinh lỗi vặt, vì vậy
        em khuyến nghị <B>Windows 10/11</B> để chơi ổn định nhất.
      </P>
    ),
  },
  {
    id: "loi-dll",
    q: "Máy tôi cài game xong cứ báo lỗi thiếu DLL, không chơi được, cách fix như thế nào?",
    a: (
      <Lines>
        <P>
          Phần lớn lỗi thiếu DLL khi chơi Heroes 3 (ví dụ{" "}
          <Code>MSVCP140.dll</Code>, <Code>VCRUNTIME140.dll</Code>,{" "}
          <Code>d3dx9_43.dll</Code>) là do máy chưa cài đủ các thư viện mà game
          và các bản mod cần. Bác xử lý lần lượt như sau:
        </P>
        <P>
          <B>1.</B> Cài bản <B>Visual C++ Redistributable</B> gộp đủ các phiên
          bản: <A href="https://www.tinyplease.com/vcpp">tinyplease.com/vcpp</A>
          .
        </P>
        <P>
          <B>2.</B> Cài <B>DirectX End-User Runtime</B> của Microsoft:{" "}
          <A href="https://www.microsoft.com/en-us/download/details.aspx?id=35">
            microsoft.com
          </A>
          .
        </P>
        <P>
          <B>3.</B> Chạy Windows Update để cập nhật Windows lên bản mới nhất.
        </P>
        <P>
          Không nên tải từng file DLL lẻ trên mạng về copy vào thư mục game vì
          dễ gây lỗi khác hoặc nhiễm virus. Nếu đã làm hết các bước trên mà vẫn
          lỗi thì mới nên tính đến việc cài lại Windows.
        </P>
      </Lines>
    ),
  },
  {
    id: "mod-can-complete",
    q: "Tôi chỉ chơi các bản mod như HotA, ERA, VCMI thì có cần mua Complete không?",
    a: (
      <P>
        Câu trả lời là có, <B>HotA</B> và <B>ERA</B> cần game gốc để lấy tài
        nguyên nên bắt buộc phải có{" "}
        <PageLink to="complete">
          <B>Complete/SoD</B>
        </PageLink>{" "}
        làm nền. <B>VCMI</B> tuy là engine riêng nhưng vẫn cần dữ liệu (hình
        ảnh, âm thanh) trích xuất từ file game gốc. Mua{" "}
        <A href="https://www.gog.com/en/game/heroes_of_might_and_magic_3_complete_edition">
          <B>Complete</B> trên GOG
        </A>{" "}
        một lần là dùng được cho tất cả. Bản <B>Complete</B> trên Steam cũng
        dùng được cho <B>HotA</B> và <B>ERA</B>, nhưng{" "}
        <B>VCMI chỉ nhận bản GOG</B> nên vẫn khuyên mua bản GOG.
      </P>
    ),
  },
  {
    id: "steam-hay-gog",
    q: "Mua Heroes 3 trên Steam được không hay bắt buộc phải mua trên GOG?",
    a: (
      <Lines>
        <P>
          <B>Complete, HotA, ERA:</B> dùng được cả bản Steam lẫn GOG, nhưng em
          vẫn khuyên mua bản GOG (bộ cài offline, không DRM).
        </P>
        <P>
          <B>VCMI và Patch HD cho Chronicles:</B> chỉ dùng được file cài của
          GOG, bản Steam không dùng được.
        </P>
        <P>
          Vì vậy nếu mua mới thì nên mua{" "}
          <PageLink to="complete">
            <B>Heroes 3 Complete</B> trên GOG
          </PageLink>{" "}
          để dùng được cho mọi phiên bản.
        </P>
      </Lines>
    ),
  },
  {
    id: "thanh-toan",
    q: "Tôi không có thẻ thanh toán quốc tế (Visa/Mastercard) thì mua Heroes 3 trên GOG hoặc Steam bằng cách nào?",
    a: (
      <Lines>
        <P>Bác có thể chọn một trong các cách sau:</P>
        <P>
          <B>1. Mở thẻ ghi nợ ảo Visa/Mastercard</B> ngay trên app ngân hàng:
          nhiều ngân hàng trong nước cho mở thẻ ảo online, liên kết thẳng với
          tài khoản thanh toán, có tiền trong tài khoản là mua được trên cả GOG
          lẫn Steam. Nhớ bật tính năng thanh toán trực tuyến/quốc tế của thẻ
          trong app trước khi mua.
        </P>
        <P>
          <B>2. Nạp tiền vào ví của tài khoản</B> (trả bằng chuyển khoản hoặc ví
          điện tử) rồi dùng số dư đó để mua game:
        </P>
        <P>
          - <B>Steam:</B> mua mã <B>Steam Wallet</B> ở{" "}
          <A href="https://www.codashop.com/vi-vn/steam-wallet-code-sea">
            Codashop
          </A>{" "}
          rồi nhập mã vào tài khoản Steam.
        </P>
        <P>
          - <B>GOG:</B> nạp tiền vào ví <B>GOG Galaxy Wallet</B> qua{" "}
          <A href="https://muacash.com/nap-tien-tai-khoan-gog-com-galaxy-wallet">
            MuaCash
          </A>
          .
        </P>
        <P>
          <B>3. Nhờ người khác mua tặng (gift):</B> nhờ bạn bè hoặc người thân
          có thẻ quốc tế mua game trên GOG hoặc Steam dưới dạng quà tặng gửi về
          tài khoản của bác, rồi bác chuyển khoản trả lại cho họ.
        </P>
        <P>
          Không nên mua key hay tài khoản giá rẻ trôi nổi vì dễ bị thu hồi hoặc
          mất tài khoản. Lưu ý <B>VCMI</B> chỉ nhận bản GOG, nên nếu mua mới thì
          nên mua{" "}
          <PageLink to="complete">
            <B>Heroes 3 Complete</B> trên GOG
          </PageLink>
          .
        </P>
      </Lines>
    ),
  },
  {
    id: "hd-patch",
    q: "HD Patch (HoMM3 HD Mod) là gì và tại sao lại cần nó?",
    a: (
      <P>
        <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) là bản vá đồ hoạ cho Heroes 3.
        Game gốc ra đời từ năm 1999 nên chỉ chạy ở độ phân giải rất thấp (800 ×
        600), khi mở trên màn hình đời mới sẽ bị mờ và không tương thích hoàn
        toàn với các hệ điều hành hiện tại. <B>HD Patch</B> (<B>HoMM3 HD Mod</B>
        ) giúp game chạy mượt trên Windows 10/11, hiển thị đúng độ phân giải màn
        hình 16:9, hỗ trợ màn rộng (widescreen), chơi ở chế độ cửa sổ, phóng to
        giao diện cùng nhiều tiện ích khác. Quan trọng hơn, nó còn có{" "}
        <B>Multiplayer online lobby</B> để chơi qua mạng với người khác. Ngoài
        ra <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) còn bổ sung nhiều tính năng như
        thêm <PageLink to="keybinds">phím tắt</PageLink>, cho phép chọn Template
        khi tạo Random Map... <B>HotA</B> và <B>ERA</B> đã tích hợp sẵn{" "}
        <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) khi cài đặt, còn với{" "}
        <B>Complete</B> thì phải cài{" "}
        <PageLink to="complete">
          <B>HD Patch</B> (<B>HoMM3 HD Mod</B>)
        </PageLink>{" "}
        thủ công.
      </P>
    ),
  },
  {
    id: "toan-man-hinh",
    q: "Làm thế nào để chuyển qua lại giữa chế độ cửa sổ và chế độ toàn màn hình khi đang chơi?",
    a: (
      <Lines>
        <P>
          Trong lúc chơi, bác bấm phím <Code>F4</Code> để chuyển qua lại giữa
          chế độ cửa sổ và toàn màn hình. Phím này dùng được ở <B>Complete</B>,{" "}
          <B>HotA</B>, <B>ERA</B> và <B>VCMI</B>.
        </P>
        <P>
          Với <B>Complete</B> cần cài thêm{" "}
          <PageLink to="complete">
            <B>HD Patch</B> (<B>HoMM3 HD Mod</B>)
          </PageLink>{" "}
          để sử dụng phím tắt này.
        </P>
      </Lines>
    ),
  },
  {
    id: "chon-phien-ban",
    q: "Nên chọn phiên bản nào để chơi?",
    a: (
      <P>
        Tuỳ theo sở thích cá nhân để chọn phiên bản phù hợp. Bác xem so sánh các
        phiên bản Heroes 3 đầy đủ ở mục{" "}
        <PageLink to="home">
          <I>&quot;Nên chọn phiên bản nào?&quot;</I> ở trang chủ
        </PageLink>{" "}
        để có cái nhìn tổng quan hơn.
      </P>
    ),
  },
  {
    id: "tieng-viet",
    q: "Có bản Heroes 3 tiếng Việt không?",
    a: (
      <P>
        Có. <B>HotA 1.8.1</B> đã có <B>Patch Việt hoá</B> by Bé Còi Team, link
        tải và hướng dẫn xem ở mục Việt hoá <B>HotA</B> trong{" "}
        <PageLink to="hota">
          trang <B>HotA</B>
        </PageLink>
        . Lưu ý patch chỉ dùng được cho <B>đúng bản HotA 1.8.1</B>.
      </P>
    ),
  },
  {
    id: "thu-muc-rieng",
    q: "Tại sao cần cài từng bản ra thư mục riêng mà không cài chung tất cả vào một thư mục cho gọn?",
    a: (
      <P>
        Vì mỗi bản mod sửa và ghi đè các file của game gốc theo cách khác nhau.
        Nếu cài chung vào một thư mục, các file sẽ đè lên nhau gây xung đột,
        hỏng game hoặc lỗi không mở được. Cài mỗi bản (<B>Complete</B>,{" "}
        <B>HotA</B>, <B>ERA</B>...) ra một thư mục riêng để chúng độc lập, không
        ảnh hưởng lẫn nhau.
      </P>
    ),
  },
  {
    id: "map-template",
    q: "Map và Template khác nhau như thế nào và cách cài?",
    a: (
      <Lines>
        <P>
          <B>Khác nhau:</B> Map (<Code>.h3m</Code>) là bản đồ dựng sẵn cố định -
          tải về chơi luôn; còn Template là &quot;khuôn&quot; để game tự sinh ra
          bản đồ ngẫu nhiên (Random Map).
        </P>
        <P>
          <B>Cài Map</B> (<Code>.h3m</Code>): copy file <Code>.h3m</Code> vào
          thư mục <Code>Maps</Code> nằm trong thư mục cài game; Map sẽ xuất hiện
          trong danh sách khi bác tạo ván <B>Single Scenario</B> mới. Khi tải
          Map từ{" "}
          <PageLink to="web">
            <B>Maps4Heroes</B>
          </PageLink>
          , nhớ lọc đúng phiên bản mình đang chơi để Map tương thích.
        </P>
        <P>
          <B>Map ERA:</B> một số Map dành cho <B>ERA</B> được đóng gói dưới dạng{" "}
          <B>scenario mod</B>. Với loại này, bác nên đọc kỹ file{" "}
          <Code>mod.json</Code> hoặc file readme đi kèm để biết Map yêu cầu bản{" "}
          <B>ERA</B> nào và có xung đột với mod nào khác không trước khi cài.
        </P>
        <P>
          <B>Cài Template Complete và ERA</B> (<Code>rmg.txt</Code>): tạo một
          thư mục mang tên Template trong <Code>_HD3_Data\Templates</Code> rồi
          copy file <Code>rmg.txt</Code> vào đó; riêng <B>Complete</B> cần cài{" "}
          <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) thì mới có thư mục này. Hướng
          dẫn chi tiết xem ở{" "}
          <PageLink to="complete">
            trang <B>Complete</B>
          </PageLink>{" "}
          hoặc{" "}
          <PageLink to="era">
            trang <B>ERA</B>
          </PageLink>
          .
        </P>
        <P>
          <B>Cài Template HotA</B> (<Code>.h3t</Code>): copy file{" "}
          <Code>.h3t</Code> vào thư mục <Code>HotA_RMGTemplates</Code> trong thư
          mục game. Hướng dẫn chi tiết xem ở{" "}
          <PageLink to="hota">
            trang <B>HotA</B>
          </PageLink>
          .
        </P>
        <P>
          <B>Chọn Template trong game:</B> vào New Game › Single Scenario ›
          Random Map, Template đã cài sẽ hiện trong danh sách ở mục Template.
        </P>
      </Lines>
    ),
  },
  {
    id: "choi-online",
    q: "Chơi PvP online với bạn bè hoặc đánh rank qua online lobby như thế nào và nên dùng phiên bản nào?",
    a: (
      <P>
        Nên dùng{" "}
        <PageLink to="hota">
          <B>HotA</B>
        </PageLink>{" "}
        vì đây là bản có cộng đồng chơi online đông nhất.{" "}
        <PageLink to="complete">
          <B>Complete</B>
        </PageLink>{" "}
        cũng chơi online được nhưng ít người chơi hơn nhiều. Cài <B>HD Patch</B>{" "}
        (<B>HoMM3 HD Mod</B>), vào mục Multiplayer trong game, tạo tài khoản là
        vào được online lobby (bắt buộc phải cài <B>HD Patch</B> (
        <B>HoMM3 HD Mod</B>) thì mới có online lobby), có cả xếp hạng (rank).
        Các Template được thiết kế cho môi trường đánh rank <B>HotA</B> là{" "}
        <B>Duel</B> và <B>Jebus Outcast</B>. Luật chơi và cách vào lobby đọc{" "}
        <A href="https://h3hota.com/en/rules">tại đây</A>.
      </P>
    ),
  },
  {
    id: "simturns",
    q: "Simultaneous Turns trong online lobby là gì và cách chỉnh nó khi đánh PvP online?",
    a: (
      <Lines>
        <P>
          <B>Simultaneous Turns</B> (viết tắt Simturns hoặc ST) là chế độ cho
          phép tất cả người chơi đi lượt <B>cùng lúc</B> thay vì chờ lần lượt
          từng người, giúp rút ngắn rất nhiều thời gian ở giai đoạn đầu ván khi
          các bên chưa chạm mặt nhau.
        </P>
        <P>
          <B>Cách bật và chỉnh:</B> người tạo phòng (host) khi bắt đầu ván trong
          lobby click vào <B>More options</B>, rồi đặt mốc thời gian mà ST hết
          hiệu lực. Mốc này ghi theo dạng <B>tháng-tuần-ngày</B>, ví dụ{" "}
          <B>117</B> nghĩa là tháng 1, tuần 1, ngày 7. Qua mốc đó game tự chuyển
          về đi lượt tuần tự như bình thường.
        </P>
        <P>
          <B>Khi nào ST dừng:</B> ST tự ngắt khi hai người bắt đầu tương tác với
          nhau - tấn công tướng, thành hay mỏ của đối phương, hoặc cùng tranh
          một đối tượng trên bản đồ. Khi đó lượt quay về đi tuần tự, và người có
          cờ ưu tiên thấp hơn phải chơi lại lượt của mình từ đầu ngày (không cần
          lặp lại y hệt các nước trước điểm ngắt).
        </P>
        <P>
          <B>Thứ tự ưu tiên</B> tính theo thứ tự cờ trong Heroes 3: Đỏ › Xanh
          dương › Nâu › Xanh lá › Cam › Tím › Ngọc lam › Hồng. Ai cờ đứng trước
          thì được ưu tiên giữ lượt, người cờ đứng sau là người phải chơi lại
          khi ST ngắt.
        </P>
      </Lines>
    ),
  },
  {
    id: "bi-cam-rank",
    q: "Tài khoản chơi online của tôi bị cấm/khoá đánh rank, tại sao lại vậy và mở lại như thế nào?",
    a: (
      <P>
        Nguyên nhân thường gặp là rời trận rank giữa chừng (bỏ trận) nhiều lần,
        cố tình huỷ trận để tránh thua, gian lận hoặc có hành vi xấu với người
        chơi khác. Đa số lệnh cấm chỉ là tạm thời và tự hết hạn sau một thời
        gian. Nếu muốn khiếu nại hoặc xin mở lại sớm, bác vào{" "}
        <A href="https://discord.gg/eDkPSNf">
          cộng đồng <B>HotA</B> ở Discord
        </A>{" "}
        để liên hệ đội ngũ quản trị, đồng thời đọc kỹ{" "}
        <A href="https://h3hota.com/en/rules">
          luật chơi online của <B>HotA</B>
        </A>{" "}
        để tránh bị phạt lần sau.
      </P>
    ),
  },
  {
    id: "era-pvp",
    q: "Tại sao ERA không thể dùng để đánh PvP online?",
    a: (
      <P>
        Do mỗi người có một cách chỉnh <B>WoG Options</B> và <B>Mod List</B>{" "}
        khác nhau dẫn đến hai máy không đồng bộ với nhau, đồng thời <B>ERA</B>{" "}
        chạy rất nặng vì phải xử lý các script liên tục nên không ổn định khi
        chơi qua mạng. Vì vậy <B>ERA</B> được thiết kế để chơi PvE offline hoặc
        hotseat (chơi lần lượt trên cùng một máy).
      </P>
    ),
  },
  {
    id: "era-mod",
    q: "ERA có thêm hệ thống mod mà WoG cũ không có, vậy nó là gì và có nên cài mod không?",
    a: (
      <P>
        <B>ERA</B> bổ sung <B>Mod Browser/Mod Manager</B> cho phép tải và
        bật/tắt từng mod dễ dàng ngay trong launcher. Bác nên cài thêm mod để
        làm phong phú nội dung, nhưng đừng bật quá nhiều mod nặng cùng lúc vì dễ
        xung đột gây lỗi. Nên cài vừa phải và đọc kỹ mô tả từng mod để biết nó
        xung đột với những mod nào và nên cài cùng mod nào.
      </P>
    ),
  },
  {
    id: "era-loi",
    q: "Tôi chơi ERA rất hay bị lỗi, nguyên nhân là gì và báo lỗi ở đâu?",
    a: (
      <P>
        Các nguyên nhân thường gặp: chưa cài đủ <B>Visual C++</B> (xem ghi chú ở{" "}
        <PageLink to="era">
          trang <B>ERA</B>
        </PageLink>
        ), bật quá nhiều mod xung đột nhau, đường dẫn cài game có dấu tiếng
        Việt. Bác thử gỡ bớt mod và cài lại <B>VC++</B> trước. Cần hỏi hoặc báo
        lỗi thì lên mục bug reports trong{" "}
        <A href="https://discord.gg/bvfJGZe">
          cộng đồng <B>ERA</B> ở Discord
        </A>
        .
      </P>
    ),
  },
  {
    id: "quan-bac-3",
    q: "Phiên bản Heroes 3 nào có quân nâng được lên bậc 3 và thêm rất nhiều đồ, quân mới?",
    a: (
      <P>
        Đó chính là{" "}
        <PageLink to="era">
          <B>ERA</B>
        </PageLink>
        . Bản này có <B>Third Upgrades Mod (ResOunD)</B> cho phép nâng cấp quân
        lên bậc 3, thêm quân mới và đồ mới.
      </P>
    ),
  },
  {
    id: "thanh-moi",
    q: "Chơi phiên bản Heroes 3 nào để có thêm các thành mới?",
    a: (
      <Lines>
        <P>
          <B>
            <PageLink to="hota">HotA</PageLink>:
          </B>{" "}
          3 thành mới là <B>Cove</B>, <B>Factory</B> và <B>Bulwark</B>.
        </P>
        <P>
          <PageLink to="era">
            <B>ERA</B>
          </PageLink>{" "}
          (cài thêm mod <B>Land Of New Towns</B>): 15 thành mới là{" "}
          <B>Wonder Woods</B>, <B>Eldorado</B>, <B>Sand Town</B>,{" "}
          <B>Shadow Town</B>, <B>Neutral Town</B>, <B>Magic Forest</B>,{" "}
          <B>Druid Town</B>, <B>Bastion</B>, <B>Cove</B>,{" "}
          <B>Knight&apos;s Castle</B>, <B>Ice Castle</B>,{" "}
          <B>Elemental Palace</B>, <B>Pyramid</B>, <B>Techno Town</B> và{" "}
          <B>Mythology</B>.
        </P>
        <P>
          <PageLink to="vcmi">
            <B>VCMI</B>
          </PageLink>{" "}
          (cài thêm các mod có tag Town): số lượng thành tuỳ thuộc vào số lượng
          mod có tag Town đã cài.
        </P>
      </Lines>
    ),
  },
  {
    id: "olden-era",
    q: "Heroes 3 ERA và Heroes of Might and Magic: Olden Era có phải là một không?",
    a: (
      <Lines>
        <P>
          Không, đây là hai thứ hoàn toàn khác nhau, chỉ trùng nhau ở chữ
          &quot;Era&quot;.
        </P>
        <P>
          <PageLink to="era">
            <B>Heroes 3 ERA</B>
          </PageLink>{" "}
          là nền tảng mod cho Heroes 3 (bản mà tool này hướng dẫn cài), phát
          triển tiếp từ <B>WoG</B> cũ và được mở rộng thêm bằng mod.
        </P>
        <P>
          <PageLink to="series">
            <B>Heroes of Might and Magic: Olden Era</B>
          </PageLink>{" "}
          là một game hoàn toàn mới do studio Unfrozen phát triển, Hooded Horse
          và Ubisoft phát hành (công bố năm 2024, ra mắt Early Access năm 2026),
          không liên quan gì đến engine của Heroes 3 hay <B>ERA</B>.
        </P>
      </Lines>
    ),
  },
  {
    id: "dien-thoai",
    q: "Tôi không có thời gian ngồi máy tính, làm thế nào để chơi trên điện thoại hoặc máy tính bảng?",
    a: (
      <P>
        Bác dùng{" "}
        <PageLink to="vcmi">
          <B>VCMI</B>
        </PageLink>{" "}
        - engine chạy được trên cả Android và iOS. Cài app <B>VCMI</B>, rồi nạp
        dữ liệu từ bản{" "}
        <PageLink to="complete">
          <B>Heroes 3 Complete GOG</B>
        </PageLink>{" "}
        (bản Steam không dùng được) là chơi được Heroes 3 ngay trên điện
        thoại/máy tính bảng.
      </P>
    ),
  },
  {
    id: "vcmi-khong-phai-h3",
    q: "Tại sao lại nói VCMI không phải Heroes 3, tôi chơi thấy giống hệt Heroes 3 mà?",
    a: (
      <P>
        Vì <B>VCMI</B> là một engine mã nguồn mở viết lại từ đầu để tái tạo
        Heroes 3, chứ không phải file game gốc của 3DO/New World Computing. Nó
        mượn lại dữ liệu (hình ảnh, âm thanh) của bản gốc nên nhìn giống hệt,
        nhưng phần &quot;động cơ&quot; bên trong là code hoàn toàn mới, nhờ vậy
        mới chạy được đa nền tảng và mở rộng thoải mái. Nói cách khác, nó là bản
        tương thích, không phải Heroes 3 nguyên gốc.
      </P>
    ),
  },
  {
    id: "vcmi-wog-hota",
    q: "WoG và HotA trong VCMI thiếu nhiều chức năng so với bản trên PC, có cách nào bổ sung không?",
    a: (
      <P>
        <B>VCMI</B> có port lại <B>WoG</B> và <B>HotA</B> dưới dạng mod nhưng
        chưa đầy đủ 100% như bản gốc trên PC. Phần còn thiếu hiện chưa có cách
        nào bổ sung, chỉ có thể đợi đội ngũ <B>VCMI</B> hoàn thiện dần.
      </P>
    ),
  },
  {
    id: "tew",
    q: "Tại sao tôi không chơi được The Empire of the World (TEW) và một số custom Map khác trên ERA?",
    a: (
      <P>
        Các Map như <B>The Empire of the World (TEW)</B> được làm dưới dạng{" "}
        <Code>[Scenarios]</Code> mod, không tương thích với bản <B>ERA 3.9</B>{" "}
        cài từ <B>Heroes Launcher</B>. Để chơi, bác tải <B>ERA Old Version</B>{" "}
        (3.8 trở xuống) ở mục &quot;<B>ERA</B> bản cũ&quot; trong{" "}
        <PageLink to="era">
          trang <B>ERA</B>
        </PageLink>
        . Cách phân biệt: bản 3.9 trở lên có biểu tượng{" "}
        <B>con phượng hoàng lửa</B>, còn bản 3.8 trở xuống vẫn dùng biểu tượng{" "}
        <B>con mắt WoG</B>.
      </P>
    ),
  },
];
