const assetPathPrefix = "./assets";
const imgLayerColorPseudo = `${assetPathPrefix}/f13c8.svg`;
const imgOnlyDevRadioIcon = `${assetPathPrefix}/6a0a8.svg`;
const imgLayerColorPseudo1 = `${assetPathPrefix}/194ad.svg`;
const imgLayerColorPseudo2 = `${assetPathPrefix}/05c4d.svg`;
const imgLayerColorPseudo3 = `${assetPathPrefix}/fa060.svg`;

type NavigationProps = {
  className?: string;
  propValue?: "Все кампании";
};

function Navigation({ className, propValue = "Все кампании" }: NavigationProps) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col items-start pt-[8px] relative w-[266px]"} data-node-id="72:2729">
      <div className="content-stretch flex flex-col gap-[2px] items-start pb-[8px] relative shrink-0 w-full" data-node-id="72:2730" data-name="Детализация">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2731" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-white content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2731;11122:4454" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2731;11122:4455" data-name="item-content">
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2731;11122:4464" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2731;11122:4465" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Детализация</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center justify-end left-0 pr-[6px] right-0 top-1/2" data-node-id="I72:2731;12716:2295" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2731;12716:2301" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Regular'] font-[436] justify-center leading-[0] min-w-px overflow-hidden relative text-[#9191a0] text-[14px] text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2731;11122:4466" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Детализация</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2731;12716:1552">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2731;11122:4475" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-[#9191a0] inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2731;12982:13949" style={{ maskImage: `url("${imgLayerColorPseudo}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2732" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2732;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2732;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2732;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[#9c45fd] border-2 border-[#9c45fd] border-solid content-stretch flex flex-col items-center justify-center overflow-clip p-[2px] relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2732;11116:6393;278:864" data-name="layer-radio">
                  <div className="relative shrink-0 size-[10px]" data-node-id="I72:2732;11116:6393;278:865" data-name=".only-dev-radio-icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgOnlyDevRadioIcon} />
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2732;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2732;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Вся кампания</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2732;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2732;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2732;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">Вся кампания</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2732;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2732;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2732;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo1}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2733" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2733;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2733;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2733;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[rgba(128,128,128,0)] border-2 border-[#f0f0f2] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2733;11116:6393;278:873" data-name="layer-radio" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2733;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2733;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">По группам</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2733;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2733;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2733;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">По группам</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2733;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2733;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2733;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo2}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-node-id="72:2734" data-name="❖ RITM-Item-Action/Grayscale/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-col items-start justify-center min-h-[36px] p-[4px] relative rounded-[10px] shrink-0 w-full" data-node-id="I72:2734;11116:6390" data-name="action-item">
            <div className="content-stretch flex gap-[6px] items-center p-[4px] relative shrink-0 w-full" data-node-id="I72:2734;11116:6391" data-name="item-content">
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-node-id="I72:2734;11116:6393" data-name="Radio-Use/Priority/MD">
                <div className="bg-[rgba(128,128,128,0)] border-2 border-[#f0f0f2] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I72:2734;11116:6393;278:873" data-name="layer-radio" />
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-end min-w-px relative" data-node-id="I72:2734;11116:6398" data-name="content-label">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] opacity-0 overflow-hidden relative shrink-0 text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2734;11116:6399" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">По креативам</p>
                </div>
                <div className="-translate-y-1/2 absolute content-stretch flex gap-[6px] items-center left-0 pr-[6px] right-0 top-[calc(50%+0.5px)]" data-node-id="I72:2734;11823:10680" data-name="label">
                  <div className="content-stretch flex flex-[1_0_0] items-center min-w-px py-[3px] relative" data-node-id="I72:2734;11823:10467" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I72:2734;11116:6400" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px] overflow-hidden text-ellipsis">По креативам</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-[1_0_0] flex-row items-center self-stretch" data-node-id="I72:2734;11823:12417">
                  <div className="flex-[1_0_0] h-full min-w-px relative" data-name="pseudo-padding" />
                </div>
              </div>
              <div className="content-stretch flex items-center min-w-[20px] relative shrink-0" data-node-id="I72:2734;11117:6224" data-name="trailing-expanded-wrapper">
                <div className="absolute bg-black inset-[0_4px_0_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[16px_16px]" data-node-id="I72:2734;12982:13973" style={{ maskImage: `url("${imgLayerColorPseudo3}")` }} data-name="layer_color_pseudo" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Navigation1() {
  return <Navigation className="bg-white content-stretch flex flex-col items-start pt-[8px] relative size-full" />;
}