import {
  Section,
  Steps,
  P,
  Code,
  Screenshot,
  Note,
  PageLink,
  LinkRow,
  B,
  Lines,
  Shots,
} from "@ui";
import caiTemplate from "@shared/assets/images/cai-template.webp";
import chonTemplate from "@shared/assets/images/chon-template.webp";
import inviteTavern from "@shared/assets/images/invite-tavern.webp";

export function TavernInvite() {
  return (
    <Section
      id="tavern"
      title="Mẹo: Bật chức năng mời tướng trong Tavern (nhà mua tướng)"
    >
      <Steps
        title="Hướng dẫn bật chức năng mời tướng"
        slug=""
        items={[
          <P key="shared-step-1">
            Mở <B>HD Launcher</B> rồi chuyển sang tab Tweaks.
          </P>,
          <P key="tavern-tweak">
            Tìm dòng <Code>{"<UI.Tavern.InviteHero>"}</Code> và sửa từ{" "}
            <Code>0</Code> sang <Code>1</Code>.
          </P>,
          "Vào game mở Tavern sẽ thấy thêm một ô để mời tướng: chọn tướng muốn mời ở ô đó rồi mua một tướng đang có sẵn, tướng vừa mời sẽ xuất hiện ngay vào chỗ vừa mua trong Tavern.",
        ]}
      />
      <Shots>
        <Screenshot
          src={inviteTavern}
          caption="Tab Tweaks trong HD Launcher: sửa <UI.Tavern.InviteHero> thành 1"
        />
      </Shots>
    </Section>
  );
}

const RMG_PACK_URL =
  "https://drive.google.com/drive/folders/10AP3FCpHCn4hhrsPy14nqzVtBRGAcu0t?usp=sharing";

export const RMG_PLAY_STEP =
  "Vào game, chọn New Game › Single Scenario › Random Map, Template vừa cài sẽ hiện trong danh sách ở mục Template.";

export function TemplateGuide() {
  return (
    <>
      <Note title="Một số lưu ý">
        <Lines>
          <P>
            Phân biệt rõ Random Map Template (<Code>rmg.txt</Code> hoặc{" "}
            <Code>.h3t</Code>) và File Map (<Code>.h3m</Code>), đây là{" "}
            <PageLink to="faq">hai khái niệm khác nhau</PageLink>.
          </P>
          <P>
            Các Template hỗ trợ tạo Map size to (G, XH, H...) thường có tiền tố
            XXL ở đầu tên.
          </P>
          <P>
            Có thể cài nhiều Template cùng một lúc, miễn là các Template nằm ở
            thư mục riêng (đối với <Code>rmg.txt</Code>) và file riêng (đối với{" "}
            <Code>.h3t</Code>).
          </P>
        </Lines>
      </Note>
      <Shots stack>
        <Screenshot
          src={caiTemplate}
          caption="Hướng dẫn cài Random Map Template cho Complete, ERA và HotA"
        />
        <Screenshot
          src={chonTemplate}
          caption="Chọn Template trong màn hình Random Map Setup"
        />
      </Shots>
    </>
  );
}

export function RmgTemplates({ needsHd }) {
  return (
    <Section id="template" title="Random Map Templates">
      {needsHd ? (
        <Note>
          <P>
            Cần cài <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) thì mới có thư mục{" "}
            <Code>_HD3_Data\Templates</Code> và chọn được Template trong game.
          </P>
        </Note>
      ) : null}
      <LinkRow
        label="Tổng hợp Random Map Templates (8XM8, 8XM8a...)"
        desc={
          <P>
            Gói Template dạng <Code>rmg.txt</Code>, dùng chung cho{" "}
            <B>Complete</B> và <B>ERA</B>.
          </P>
        }
        url={RMG_PACK_URL}
      />
      <Steps
        title="Hướng dẫn cài Template"
        slug=""
        items={[
          "Tải gói Random Map Templates ở link trên.",
          <P key="rmg-extract">
            Chọn Template cần cài (ví dụ 8XM8, 8XM8a...) và giải nén để lấy file{" "}
            <Code>rmg.txt</Code> của Template đó.
          </P>,
          <P key="rmg-copy">
            Vào thư mục game, tìm thư mục <Code>_HD3_Data\Templates</Code>, tạo
            một thư mục mới mang tên Template (ví dụ <Code>8XM8</Code>) rồi copy
            file <Code>rmg.txt</Code> vào đó.
          </P>,
          RMG_PLAY_STEP,
        ]}
      />
      <TemplateGuide />
    </Section>
  );
}

export function FaqNote() {
  return (
    <Note title="Gặp lỗi khi cài hoặc chơi?">
      <P>
        Bác đọc trang <PageLink to="faq">FAQ</PageLink> trước, các lỗi thường
        gặp và cách xử lý đều có ở đó.
      </P>
    </Note>
  );
}

export const SYSREQ_BASE = [
  { label: "Hệ điều hành", value: "Windows 10/11" },
  { label: "CPU", value: "1.8 GHz trở lên" },
  { label: "RAM", value: "2 GB" },
  { label: "Đồ hoạ", value: "3D graphics card compatible with DirectX 9.0c" },
];
