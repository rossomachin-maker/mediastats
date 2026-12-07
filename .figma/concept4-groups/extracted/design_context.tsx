const assetPathPrefix = "./assets";
const imgOnlyDevCheckboxIcon = `${assetPathPrefix}/acc9c.svg`;
const imgLayerColorPseudo = `${assetPathPrefix}/ce465.svg`;
const imgLayerColorPseudo1 = `${assetPathPrefix}/5e467.svg`;
const imgOnlyDevRadioIcon = `${assetPathPrefix}/6a0a8.svg`;
const imgLayerColorPseudo2 = `${assetPathPrefix}/76279.svg`;
const imgLayerColorPseudo3 = `${assetPathPrefix}/981c4.svg`;
const imgLayerColorPseudo4 = `${assetPathPrefix}/7b8da.svg`;
const imgLayerColorPseudo5 = `${assetPathPrefix}/caadd.svg`;

type CheckboxUsePriorityMdProps = {
  className?: string;
  active?: boolean;
  intermediate?: boolean;
  nativeState?: "Enabled";
  radius?: "Primary";
};

function CheckboxUsePriorityMd({ className, active = true, intermediate = false, nativeState = "Enabled", radius = "Primary" }: CheckboxUsePriorityMdProps) {
  return (
    <div className={className || "content-stretch flex items-center justify-center overflow-clip relative"} data-node-id="72:24">
      <div className="bg-[#9c45fd] border-[#9c45fd] border-[2.5px] border-solid content-stretch flex flex-col items-center justify-center overflow-clip p-[2.5px] relative rounded-[6px] shrink-0 size-[20px]" data-node-id="72:25" data-name="layer-checkbox">
        <div className="relative shrink-0 size-[10px]" data-node-id="72:26" data-name=".only-dev-checkbox-icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOnlyDevCheckboxIcon} />
        </div>
      </div>
    </div>
  );
}

type MassActionsProps = {
  className?: string;
  propValue?: boolean;
  propValue1?: boolean;
};

function MassActions({ className, propValue = true, propValue1 = true }: MassActionsProps) {
  return (
    <div className={className || "content-stretch flex gap-[2px] items-start relative w-[266px]"} data-node-id="72:2705" data-name=".Mass actions">
      {propValue && (
        <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[24px] px-[5px] py-[3px] relative rounded-[4px] shrink-0" data-node-id="72:2706" data-name="❖ RITM-Button/Status/XS">
          <div className="content-stretch flex flex-col items-center justify-center px-[3px] relative shrink-0" data-node-id="I72:2706;12188:240" data-name="button-labels">
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="I72:2706;12188:241" data-name="labels-group">
              <div className="content-stretch flex items-center justify-center py-[3px] relative shrink-0" data-node-id="I72:2706;12188:242" data-name="symbol_xs_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[11.2px] text-black text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I72:2706;12188:243" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[14px]">Выбрать все</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {propValue1 && (
        <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[24px] px-[5px] py-[3px] relative rounded-[4px] shrink-0" data-node-id="72:2707" data-name="❖ RITM-Button/Status/XS">
          <div className="content-stretch flex flex-col items-center justify-center px-[3px] relative shrink-0" data-node-id="I72:2707;12188:240" data-name="button-labels">
            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="I72:2707;12188:241" data-name="labels-group">
              <div className="content-stretch flex items-center justify-center py-[3px] relative shrink-0" data-node-id="I72:2707;12188:242" data-name="symbol_xs_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#ef4444] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I72:2707;12188:243" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[14px]">Сбросить</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type NavigationProps = {
  className?: string;
  propValue?: "По группам";
};

function Navigation({ className, propValue = "По группам" }: NavigationProps) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col gap-[4px] items-start pt-[8px] relative w-[266px]"} data-node-id="72:2709">
      <div className="border-[#f0f0f2] border-b border-solid content-stretch flex flex-col gap-[2px] items-start pb-[8px] relative shrink-0 w-[266px]" data-node-id="72:2710" data-name="Детализация">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2711" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-white content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2711;11122:4454" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2711;11122:4455" data-name="item-content">
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2711;11122:4464" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2711;11122:4465" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Детализация</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center justify-end left-0 pr-[6px] right-0 top-1/2" data-node-id="I72:2711;12716:2295" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2711;12716:2301" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px overflow-hidden relative text-[#9191a0] text-[14px] text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2711;11122:4466" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Детализация</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2711;12716:1552">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2711;11122:4475" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-[#9191a0] inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2711;12982:13949" style={{ maskImage: `url("${imgLayerColorPseudo}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2712" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2712;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2712;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2712;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[rgba(128,128,128,0)] border-2 border-[#f0f0f2] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2712;11116:6393;278:873" data-name="layer-radio" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2712;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2712;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Вся кампания</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2712;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2712;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2712;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Вся кампания</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2712;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2712;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2712;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo1}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2713" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2713;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2713;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2713;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[#9c45fd] border-2 border-[#9c45fd] border-solid content-stretch flex flex-col items-center justify-center overflow-clip p-[2px] relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2713;11116:6393;278:864" data-name="layer-radio">
                  <div className="relative shrink-0 size-[10px]" data-node-id="I72:2713;11116:6393;278:865" data-name=".only-dev-radio-icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOnlyDevRadioIcon} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2713;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2713;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">По группам</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2713;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2713;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2713;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">По группам</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2713;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2713;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2713;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo2}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2714" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2714;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2714;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2714;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[rgba(128,128,128,0)] border-2 border-[#f0f0f2] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2714;11116:6393;278:873" data-name="layer-radio" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2714;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2714;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">По креативам</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2714;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2714;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2714;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">По креативам</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2714;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2714;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2714;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo3}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-node-id="72:2715" data-name="Группы и креативы">
        <MassActions className="content-stretch flex gap-[2px] items-start relative shrink-0 w-[266px]" propValue={false} />
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="72:2717" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2717;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2717;11116:6391" data-name="item-content">
              <CheckboxUsePriorityMd className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" />
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2717;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2717;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Группа 1</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2717;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2717;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2717;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Группа 1</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2717;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2717;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2717;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo4}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="72:2718" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2718;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2718;11116:6391" data-name="item-content">
              <CheckboxUsePriorityMd className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" />
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2718;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2718;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Группа 2</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2718;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2718;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2718;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Группа 2</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2718;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2718;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2718;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo5}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navigation1() {
  return <Navigation className="bg-white content-stretch flex flex-col gap-[4px] items-start pt-[8px] relative size-full" />;
}