const assetPathPrefix = "./assets";
const imgLayerColorPseudo = `${assetPathPrefix}/eeaa3.svg`;
const imgRitmTypographyIconArrowDownAndNumberAscending = `${assetPathPrefix}/f1933.svg`;
const imgLayerColorPseudo1 = `${assetPathPrefix}/cffe4.svg`;
const imgLayerColorPseudo2 = `${assetPathPrefix}/0412e.svg`;
const imgLayerColorPseudo3 = `${assetPathPrefix}/b18be.svg`;

type RitmTableCellGridIndentProps = {
  className?: string;
  level?: boolean;
};

function RitmTableCellGridIndent({ className, level = false }: RitmTableCellGridIndentProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip relative"} data-node-id="31:443">
      <div className="h-[16px] relative shrink-0 w-0" data-node-id="31:444" data-name="pseudo" />
    </div>
  );
}

type ComponentProps = {
  className?: string;
  propValue?: "Раскрытая группа" | "Вложенная зона";
};

function Component({ className, propValue = "Раскрытая группа" }: ComponentProps) {
  const is = propValue === "Вложенная зона";
  const is1 = propValue === "Раскрытая группа";
  return (
    <div className={className || "content-stretch flex h-[36px] items-center relative w-[974px]"} id={is ? "node-31_3859" : "node-31_3852"} style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }}>
      <div className={`border-0 border-[#dcdce1] border-solid content-stretch flex min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px] ${is ? "items-start" : "items-center"}`} id={is ? "node-31_3860" : "node-31_3853"} data-name="❖ RITM-Table-Cell/Grid">
        {is1 && (
          <>
            <div className="flex flex-row items-center self-stretch" data-node-id="I31:3853;5048:34099">
              <div className="content-stretch flex h-full items-center pr-[4px] py-[4px] relative shrink-0" data-name="layer-expander">
                <RitmTableCellGridIndent className="content-stretch flex h-full items-center overflow-clip relative shrink-0" />
                <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3853;5048:34101" data-name="layer-chevron">
                  <div className="absolute content-stretch flex items-start right-0 top-0" data-node-id="I31:3853;5048:34102" data-name="❖ RITM-Table-Cell/Grid/Chevron">
                    <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0" data-node-id="I31:3853;5048:34102;1098:210184" data-name="❖ RITM-Symbol-Action/Chevron">
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I31:3853;5048:34102;1098:210184;4201:26100" data-name="action-icon">
                        <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I31:3853;5048:34102;1098:210184;4201:26103" style={{ maskImage: `url("${imgLayerColorPseudo}")` }} data-name="layer_color_pseudo" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3853;5048:34103" data-name="❖ RITM-Table-Content/String">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3853;5048:34103;39:707" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3853;5048:34103;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]" dir="auto">
                    Wildberries
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
        {is && (
          <>
            <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3860;240:41133" data-name="layer-expander">
              <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3860;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
                <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3860;240:41135;83:27508" data-name="pseudo-indent" />
              </div>
              <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3860;1097:206841" data-name="layer-chevron" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3860;240:41138" data-name="❖ RITM-Table-Content/String">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3860;240:41138;39:707" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3860;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]" dir="auto">
                    Поиск
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" id={is ? "node-31_3861" : "node-31_3854"} data-name="❖ RITM-Table-Cell/Grid">
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" id={is ? "node-I31_3861-62_23797" : "node-I31_3854-62_23797"} data-name="❖ RITM-Table-Content/String">
          <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" id={is ? "node-I31_3861-62_23797-39_705" : "node-I31_3854-62_23797-39_705"} data-name="symbol_sm_pseudo">
            <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" id={is ? "node-I31_3861-62_23797-4_2486" : "node-I31_3854-62_23797-4_2486"} style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
              <p className="leading-[16px]" dir="auto">
                {is ? "512 000" : "1 230 000"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" id={is ? "node-31_3862" : "node-31_3855"} data-name="❖ RITM-Table-Cell/Grid">
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" id={is ? "node-I31_3862-62_23797" : "node-I31_3855-62_23797"} data-name="❖ RITM-Table-Content/String">
          <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" id={is ? "node-I31_3862-62_23797-39_705" : "node-I31_3855-62_23797-39_705"} data-name="symbol_sm_pseudo">
            <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" id={is ? "node-I31_3862-62_23797-4_2486" : "node-I31_3855-62_23797-4_2486"} style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
              <p className="leading-[16px]" dir="auto">
                {is ? "22 000 ₽" : "52 000 ₽"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" id={is ? "node-31_3863" : "node-31_3856"} data-name="❖ RITM-Table-Cell/Grid">
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" id={is ? "node-I31_3863-62_23797" : "node-I31_3856-62_23797"} data-name="❖ RITM-Table-Content/String">
          <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" id={is ? "node-I31_3863-62_23797-39_705" : "node-I31_3856-62_23797-39_705"} data-name="symbol_sm_pseudo">
            <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" id={is ? "node-I31_3863-62_23797-4_2486" : "node-I31_3856-62_23797-4_2486"} style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
              <p className="leading-[16px]" dir="auto">
                {is ? "10 240" : "24 350"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" id={is ? "node-31_3864" : "node-31_3857"} data-name="❖ RITM-Table-Cell/Grid">
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" id={is ? "node-I31_3864-62_23797" : "node-I31_3857-62_23797"} data-name="❖ RITM-Table-Content/String">
          <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" id={is ? "node-I31_3864-62_23797-39_705" : "node-I31_3857-62_23797-39_705"} data-name="symbol_sm_pseudo">
            <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" id={is ? "node-I31_3864-62_23797-4_2486" : "node-I31_3857-62_23797-4_2486"} style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
              <p className="leading-[16px]" dir="auto">
                {is ? "2,12 %" : "2,03 %"}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" id={is ? "node-31_3865" : "node-31_3858"} data-name="❖ RITM-Table-Cell/Grid">
        <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" id={is ? "node-I31_3865-62_23797" : "node-I31_3858-62_23797"} data-name="❖ RITM-Table-Content/String">
          <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" id={is ? "node-I31_3865-62_23797-39_705" : "node-I31_3858-62_23797-39_705"} data-name="symbol_sm_pseudo">
            <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" id={is ? "node-I31_3865-62_23797-4_2486" : "node-I31_3858-62_23797-4_2486"} style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
              <p className="leading-[16px]" dir="auto">
                {is ? "2,15 ₽" : "2,14 ₽"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type RitmTableCellHeaderSortProps = {
  className?: string;
  dataType?: "Number";
  sorting?: "Asc";
};

function RitmTableCellHeaderSort({ className, dataType = "Number", sorting = "Asc" }: RitmTableCellHeaderSortProps) {
  return (
    <div className={className || "content-stretch flex items-center overflow-clip relative"} data-node-id="31:260">
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[6px] shrink-0" data-node-id="31:261" data-name="wrapper-arrow">
        <div className="relative shrink-0 size-[16px]" data-node-id="31:262" data-name="❖ RITM-TypographyIcon-arrow-down-and-number-ascending">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRitmTypographyIconArrowDownAndNumberAscending} />
        </div>
      </div>
    </div>
  );
}

function Component1({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[rgba(128,128,128,0)] content-stretch flex items-center relative w-[974px]"} data-node-id="31:2475" data-name="Зоны показов / Заголовок">
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start relative shrink-0 w-[240px]" data-node-id="31:2476" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2476;30:19550" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start justify-end min-h-[28px] min-w-px pl-[6px] py-[6px] relative" data-node-id="I31:2476;30:19552" data-name="header-content">
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2476;204:34799" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2476;30:19553" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">Название</p>
              </div>
            </div>
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start left-[6px] pr-[6px] right-0 top-1/2" data-node-id="I31:2476;69:26178" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I31:2476;151:56484" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px]" data-node-id="I31:2476;30:19554" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">Название</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2476;69:26324" data-name="pseudo-sorting" />
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2476;77:23596" data-name="pseudo-padding" />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="31:2477" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start justify-end min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2477;185:42552" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start min-h-[28px] min-w-px pr-[6px] py-[6px] relative" data-node-id="I31:2477;185:42556" data-name="header-content">
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2477;185:42570" data-name="pseudo-padding" />
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start justify-end left-0 pl-[6px] right-[6px] top-1/2" data-node-id="I31:2477;185:42562" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px py-[3px] relative" data-node-id="I31:2477;185:42564" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis text-right tracking-[0.3px]" data-node-id="I31:2477;185:42565" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">Показы</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2477;185:42566" data-name="pseudo-sorting" />
            </div>
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2477;210:35215" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis text-right tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2477;185:42561" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">Показы</p>
              </div>
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="31:2478" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start justify-end min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2478;185:42552" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start min-h-[28px] min-w-px pr-[6px] py-[6px] relative" data-node-id="I31:2478;185:42556" data-name="header-content">
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2478;185:42570" data-name="pseudo-padding" />
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start justify-end left-0 pl-[6px] right-[6px] top-1/2" data-node-id="I31:2478;185:42562" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px py-[3px] relative" data-node-id="I31:2478;185:42564" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis text-right tracking-[0.3px]" data-node-id="I31:2478;185:42565" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">Расход</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2478;185:42566" data-name="pseudo-sorting" />
            </div>
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2478;210:35215" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis text-right tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2478;185:42561" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">Расход</p>
              </div>
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="31:2479" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start justify-end min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2479;185:42552" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start min-h-[28px] min-w-px pr-[6px] py-[6px] relative" data-node-id="I31:2479;185:42556" data-name="header-content">
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2479;185:42570" data-name="pseudo-padding" />
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start justify-end left-0 pl-[6px] right-[6px] top-1/2" data-node-id="I31:2479;185:42562" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px py-[3px] relative" data-node-id="I31:2479;185:42564" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis text-right tracking-[0.3px]" data-node-id="I31:2479;185:42565" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">Клики</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2479;185:42566" data-name="pseudo-sorting" />
            </div>
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2479;210:35215" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis text-right tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2479;185:42561" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">Клики</p>
              </div>
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-node-id="31:2480" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start justify-end min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2480;185:42552" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start min-h-[28px] min-w-px pr-[6px] py-[6px] relative" data-node-id="I31:2480;185:42556" data-name="header-content">
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2480;185:42570" data-name="pseudo-padding" />
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start justify-end left-0 pl-[6px] right-[6px] top-1/2" data-node-id="I31:2480;185:42562" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px py-[3px] relative" data-node-id="I31:2480;185:42564" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis text-right tracking-[0.3px]" data-node-id="I31:2480;185:42565" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">CTR</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2480;185:42566" data-name="pseudo-sorting" />
            </div>
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2480;210:35215" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis text-right tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2480;185:42561" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">CTR</p>
              </div>
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
          </div>
        </div>
      </div>
      <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start relative shrink-0 w-[100px]" data-node-id="31:2481" data-name="❖ RITM-Table-Cell/Header">
        <div className="content-stretch flex items-start justify-end min-h-[36px] px-[6px] py-[4px] relative shrink-0 w-full" data-node-id="I31:2481;185:42552" data-name="table-header">
          <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-start min-h-[28px] min-w-px pr-[6px] py-[6px] relative" data-node-id="I31:2481;185:42556" data-name="header-content">
            <div className="flex-[1_0_0] min-w-px relative self-stretch" data-node-id="I31:2481;185:42570" data-name="pseudo-padding" />
            <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-start justify-end left-0 pl-[6px] right-[6px] top-1/2" data-node-id="I31:2481;185:42562" data-name="content-label">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-end min-w-px py-[3px] relative" data-node-id="I31:2481;185:42564" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis text-right tracking-[0.3px]" data-node-id="I31:2481;185:42565" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px]">CPC</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-[16px]" data-node-id="I31:2481;185:42566" data-name="pseudo-sorting" />
            </div>
            <div className="content-stretch flex items-center opacity-0 py-[3px] relative shrink-0" data-node-id="I31:2481;210:35215" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[#63616c] text-[14px] text-ellipsis text-right tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2481;185:42561" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]">CPC</p>
              </div>
            </div>
            <RitmTableCellHeaderSort className="content-stretch flex items-center overflow-clip relative shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Component2({ className }: { className?: string }) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] w-[1054px]"} data-node-id="31:3873" data-name="Зоны показов">
      <Component1 className="bg-[rgba(128,128,128,0)] content-stretch flex items-center relative shrink-0 w-full" />
      <Component className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" />
      <Component className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" propValue="Вложенная зона" />
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-node-id="31:3877" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3877;186:79738" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3877;186:79738;240:41133" data-name="layer-expander">
            <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3877;186:79738;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3877;186:79738;240:41135;83:27508" data-name="pseudo-indent" />
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3877;186:79738;1097:206841" data-name="layer-chevron" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79738;240:41138" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79738;240:41138;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3877;186:79738;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  Рекомендации
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3877;186:79740" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79740;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79740;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3877;186:79740;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  512 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3877;186:79741" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79741;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79741;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3877;186:79741;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  22 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3877;186:79742" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79742;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79742;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3877;186:79742;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  10 240
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3877;186:79743" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79743;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79743;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3877;186:79743;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,12 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3877;186:79744" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3877;186:79744;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3877;186:79744;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3877;186:79744;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,15 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-node-id="31:3878" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3878;186:79738" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3878;186:79738;240:41133" data-name="layer-expander">
            <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3878;186:79738;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3878;186:79738;240:41135;83:27508" data-name="pseudo-indent" />
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3878;186:79738;1097:206841" data-name="layer-chevron" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79738;240:41138" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79738;240:41138;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3878;186:79738;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  Корзина
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3878;186:79740" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79740;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79740;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3878;186:79740;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  512 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3878;186:79741" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79741;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79741;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3878;186:79741;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  22 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3878;186:79742" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79742;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79742;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3878;186:79742;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  10 240
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3878;186:79743" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79743;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79743;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3878;186:79743;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,12 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3878;186:79744" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3878;186:79744;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3878;186:79744;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3878;186:79744;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,15 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-full" data-node-id="31:3879" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-center min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3879;186:79730" data-name="❖ RITM-Table-Cell/Grid">
          <div className="flex flex-row items-center self-stretch" data-node-id="I31:3879;186:79730;5048:34099">
            <div className="content-stretch flex h-full items-center pr-[4px] py-[4px] relative shrink-0" data-name="layer-expander">
              <RitmTableCellGridIndent className="content-stretch flex h-full items-center overflow-clip relative shrink-0" />
              <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3879;186:79730;5048:34101" data-name="layer-chevron">
                <div className="absolute content-stretch flex items-start right-0 top-0" data-node-id="I31:3879;186:79730;5048:34102" data-name="❖ RITM-Table-Cell/Grid/Chevron">
                  <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0" data-node-id="I31:3879;186:79730;5048:34102;1098:210184" data-name="❖ RITM-Symbol-Action/Chevron">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I31:3879;186:79730;5048:34102;1098:210184;4201:26100" data-name="action-icon">
                      <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I31:3879;186:79730;5048:34102;1098:210184;4201:26103" style={{ maskImage: `url("${imgLayerColorPseudo}")` }} data-name="layer_color_pseudo" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79730;5048:34103" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79730;5048:34103;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3879;186:79730;5048:34103;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  Рекламная сеть
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3879;186:79732" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79732;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79732;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3879;186:79732;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  1 230 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3879;186:79733" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79733;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79733;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3879;186:79733;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  52 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3879;186:79734" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79734;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79734;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3879;186:79734;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  24 350
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3879;186:79735" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79735;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79735;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3879;186:79735;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,03 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3879;186:79736" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3879;186:79736;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3879;186:79736;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3879;186:79736;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,14 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-[1052px]" data-node-id="31:3880" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3880;186:79738" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3880;186:79738;240:41133" data-name="layer-expander">
            <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3880;186:79738;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3880;186:79738;240:41135;83:27508" data-name="pseudo-indent" />
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3880;186:79738;1097:206841" data-name="layer-chevron" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79738;240:41138" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79738;240:41138;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3880;186:79738;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  РивГош
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3880;186:79740" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79740;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79740;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3880;186:79740;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  512 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3880;186:79741" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79741;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79741;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3880;186:79741;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  22 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3880;186:79742" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79742;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79742;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3880;186:79742;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  10 240
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3880;186:79743" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79743;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79743;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3880;186:79743;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,12 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3880;186:79744" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3880;186:79744;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3880;186:79744;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3880;186:79744;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,15 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-[1052px]" data-node-id="31:3881" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3881;186:79738" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3881;186:79738;240:41133" data-name="layer-expander">
            <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3881;186:79738;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3881;186:79738;240:41135;83:27508" data-name="pseudo-indent" />
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3881;186:79738;1097:206841" data-name="layer-chevron" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79738;240:41138" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79738;240:41138;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3881;186:79738;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  ЕАптека
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3881;186:79740" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79740;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79740;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3881;186:79740;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  512 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3881;186:79741" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79741;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79741;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3881;186:79741;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  22 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3881;186:79742" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79742;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79742;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3881;186:79742;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  10 240
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3881;186:79743" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79743;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79743;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3881;186:79743;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,12 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3881;186:79744" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3881;186:79744;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3881;186:79744;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3881;186:79744;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,15 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex h-[36px] items-center relative shrink-0 w-[1052px]" data-node-id="31:3882" style={{ backgroundImage: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%), linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 0) 100%)" }} data-name="Зоны показов / Строка">
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[240px]" data-node-id="I31:3882;186:79738" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex items-start pr-[4px] py-[4px] relative self-stretch shrink-0" data-node-id="I31:3882;186:79738;240:41133" data-name="layer-expander">
            <div className="content-stretch flex h-full items-center overflow-clip relative shrink-0" data-node-id="I31:3882;186:79738;240:41135" data-name="❖ RITM-Table-Cell/Grid/Indent">
              <div className="h-[16px] relative shrink-0 w-[20px]" data-node-id="I31:3882;186:79738;240:41135;83:27508" data-name="pseudo-indent" />
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-node-id="I31:3882;186:79738;1097:206841" data-name="layer-chevron" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79738;240:41138" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79738;240:41138;39:707" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black tracking-[0.3px]" data-node-id="I31:3882;186:79738;240:41138;4:2482" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">{`FUN&SUN`}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3882;186:79740" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79740;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79740;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3882;186:79740;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  512 000
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3882;186:79741" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79741;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79741;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3882;186:79741;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  22 000 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex flex-[1_0_0] items-start min-h-[36px] min-w-px px-[12px] py-[6px] relative" data-node-id="I31:3882;186:79742" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79742;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79742;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3882;186:79742;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  10 240
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3882;186:79743" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79743;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79743;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3882;186:79743;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,12 %
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="border-0 border-[#dcdce1] border-solid content-stretch flex items-start min-h-[36px] px-[12px] py-[6px] relative shrink-0 w-[100px]" data-node-id="I31:3882;186:79744" data-name="❖ RITM-Table-Cell/Grid">
          <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[4px] relative" data-node-id="I31:3882;186:79744;62:23797" data-name="❖ RITM-Table-Content/String">
            <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3882;186:79744;62:23797;39:705" data-name="symbol_sm_pseudo">
              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px relative text-[14px] text-black text-right tracking-[0.3px]" data-node-id="I31:3882;186:79744;62:23797;4:2486" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                <p className="leading-[16px]" dir="auto">
                  2,15 ₽
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type HeaderProps = {
  className?: string;
  actions?: boolean;
};

function Header({ className, actions = true }: HeaderProps) {
  return (
    <div className={className || "content-stretch flex h-[68px] items-center justify-between p-[16px] relative w-[1062px]"} data-node-id="31:2040" data-name="Header / Зоны показов">
      <div className="content-stretch flex h-full items-center justify-between relative shrink-0 w-[1030px]" data-node-id="31:2041" data-name="container">
        <div className="content-stretch flex items-center relative rounded-[10px] shrink-0" data-node-id="31:2042" data-name="title">
          <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[554] leading-[28px] relative shrink-0 text-[22.4px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="31:2043" style={{ fontVariationSettings: '"GRAD" 0' }}>
            Зоны показов
          </p>
        </div>
        {actions && (
          <div className="content-stretch flex items-start relative shrink-0" data-node-id="31:2044" data-name="actions">
            <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip relative rounded-[10px] shrink-0" data-node-id="31:2045" data-name="❖ RITM-Chips/Grayscale/MD">
              <div className="content-stretch flex items-center justify-center px-[10px] py-[6px] relative shrink-0" data-node-id="I31:2045;2150:6980" data-name="layer-chips">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I31:2045;2150:6981" data-name="chips-icon-leading">
                  <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I31:2045;2150:6984" style={{ maskImage: `url("${imgLayerColorPseudo1}")` }} data-name="layer_color_pseudo" />
                </div>
                <div className="content-stretch flex flex-col items-center justify-center px-[6px] py-[3px] relative shrink-0" data-node-id="I31:2045;2150:6985" data-name="chips-labels">
                  <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I31:2045;2150:6986" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I31:2045;2150:6987" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px]">Экспорт</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MainContent() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pt-[24px] relative size-full" data-node-id="31:3883" data-name="Main content">
      <div className="bg-white content-stretch flex h-[36px] items-start justify-between relative shrink-0 w-full" data-node-id="31:3884" data-name="Main controls">
        <div className="bg-[#f0f0f2] content-stretch flex items-center overflow-clip p-[3px] relative rounded-[10px] shrink-0 w-[400px]" data-node-id="I31:3884;87:56536" data-name="❖ RITM Segment Control/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] items-center justify-center min-h-[30px] min-w-[30px] overflow-clip px-[7px] py-[4px] relative rounded-[7px]" data-node-id="I31:3884;87:56536;101:12585" data-name="❖ RITM-Segment">
            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start justify-center min-w-px px-[6px] relative" data-node-id="I31:3884;87:56536;101:12585;453:1105" data-name="segment-text">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3884;87:56536;101:12585;453:1106" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-center text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I31:3884;87:56536;101:12585;453:1107" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Сводка</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] items-center justify-center min-h-[30px] min-w-[30px] overflow-clip px-[7px] py-[4px] relative rounded-[7px]" data-node-id="I31:3884;87:56536;101:12586" data-name="❖ RITM-Segment">
            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start justify-center min-w-px px-[6px] relative" data-node-id="I31:3884;87:56536;101:12586;453:1105" data-name="segment-text">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3884;87:56536;101:12586;453:1106" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-center text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I31:3884;87:56536;101:12586;453:1107" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Воронка</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] items-center justify-center min-h-[30px] min-w-[30px] overflow-clip px-[7px] py-[4px] relative rounded-[7px]" data-node-id="I31:3884;87:56536;101:12587" data-name="❖ RITM-Segment">
            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start justify-center min-w-px px-[6px] relative" data-node-id="I31:3884;87:56536;101:12587;453:1081" data-name="segment-text">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I31:3884;87:56536;101:12587;453:1082" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-center text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I31:3884;87:56536;101:12587;453:1083" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Зоны показа</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I31:3884;87:64504" data-name="Controls">
          <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip relative rounded-[10px] shrink-0" data-node-id="I31:3884;87:56537" data-name="16.02.2026 – 22.02.2026">
            <div className="content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip px-[10px] py-[6px] relative shrink-0" data-node-id="I31:3884;87:56537;5127:20403" data-name="layer-chips">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I31:3884;87:56537;5127:20404" data-name="chips-icon-leading">
                <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I31:3884;87:56537;5127:20407" style={{ maskImage: `url("${imgLayerColorPseudo2}")` }} data-name="layer_color_pseudo" />
              </div>
              <div className="content-stretch flex items-center justify-center px-[6px] py-[3px] relative shrink-0" data-node-id="I31:3884;87:56537;5127:20408" data-name="chips-labels">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I31:3884;87:56537;8002:9316" data-name="label">
                  <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I31:3884;87:56537;5127:20409" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I31:3884;87:56537;5127:20410" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px]">16.02.2026 – 22.02.2026</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0" data-node-id="I31:3884;87:56537;5457:22278" data-name="❖ RITM-Symbol-Action/Expand">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I31:3884;87:56537;5457:22278;5149:11398" data-name="action-icon">
                  <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I31:3884;87:56537;5457:22278;5149:11401" style={{ maskImage: `url("${imgLayerColorPseudo3}")` }} data-name="layer_color_pseudo" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f6f6f8] content-stretch flex flex-col items-start p-[4px] relative rounded-[14px] shrink-0 w-full" data-node-id="31:3885" data-name="Показы по регионам">
        <Header className="content-stretch flex h-[68px] items-center justify-between p-[16px] relative shrink-0 w-[1062px]" />
        <Component2 className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-[1054px]" />
      </div>
    </div>
  );
}