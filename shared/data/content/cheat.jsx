import {
  Note,
  P,
  B,
  Lines,
  PageLink,
  CheatTable,
  A,
  Source,
  Searchable,
  PinReset,
} from "@ui";
import { CHEATS } from "../cheats.js";
import { CHEAT_PIN, cheatPin } from "../../lib/pins.js";

export const CHEAT_COUNT = CHEATS.length;

const CHEAT_PIN_IDS = CHEATS.map(cheatPin);

export const CHEAT_CONTENT = (
  <>
    <Note title="Cách dùng">
      <P>
        Để nhập mã cheat, bấm phím <B>Tab</B> (hoặc click/chạm vào thanh trạng
        thái phía dưới) để mở khung chat trong game rồi gõ mã. Cách này áp dụng
        chung cho mọi phiên bản. Chỉ dùng mã cheat khi đánh PvE offline, không
        dùng khi đánh PvP online. Click (hoặc chạm) vào mã để copy nhanh.
      </P>
    </Note>
    <Note title="Riêng với ERA">
      <P>
        Các mã ở bảng dưới là cách cheat truyền thống: gõ mã vào khung chat.
        Riêng <B>ERA</B> còn có mod <B>TrainerX</B> (có sẵn khi cài <B>ERA</B>{" "}
        mới nhất) cho phép cheat trực tiếp trong game qua menu cheat, chỉnh sâu
        vào tướng, quân, đồ, tài nguyên. Hướng dẫn chi tiết xem ở{" "}
        <PageLink to="era">
          trang <B>ERA</B>
        </PageLink>
        .
      </P>
    </Note>
    <Note title="Siêu cheat">
      <Lines>
        <P>
          <B>nwctheone:</B> cần cài <B>HD Patch</B> (<B>HoMM3 HD Mod</B>) để có
          thể sử dụng (
          <PageLink to="hota">
            <B>HotA</B>
          </PageLink>{" "}
          và{" "}
          <PageLink to="era">
            <B>ERA</B>
          </PageLink>{" "}
          đã tích hợp sẵn,{" "}
          <PageLink to="complete">
            <B>Complete</B>
          </PageLink>{" "}
          cần phải cài thủ công).
        </P>
        <P>
          <B>vcmigod:</B> mã riêng dành cho bản{" "}
          <PageLink to="vcmi">
            <B>VCMI</B>
          </PageLink>{" "}
          (<B>VCMI</B> không phải là Heroes 3 mà là một engine viết lại game nên
          không thể cài <B>HD Patch</B> (<B>HoMM3 HD Mod</B>), do đó đội ngũ{" "}
          <B>VCMI</B> tạo ra mã riêng).
        </P>
      </Lines>
    </Note>
    <Searchable placeholder="Tìm theo mã cheat hoặc tác dụng">
      <PinReset ids={CHEAT_PIN_IDS} prefix={CHEAT_PIN} unit="mã cheat" />
      <CheatTable rows={CHEATS} />
    </Searchable>
    <Source>
      Nguồn:{" "}
      <A href="https://heroes.thelazy.net/index.php/Cheats">
        heroes.thelazy.net
      </A>{" "}
      và <A href="https://vcmi.eu/players/Cheat_Codes">vcmi.eu</A>.
    </Source>
  </>
);
