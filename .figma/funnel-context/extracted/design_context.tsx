const assetPathPrefix = "./assets";
const imgLayerColorPseudo = `${assetPathPrefix}/47169.svg`;
const imgLayerColorPseudo1 = `${assetPathPrefix}/2423d.svg`;
const imgLayerColorPseudo2 = `${assetPathPrefix}/968a0.svg`;
const imgLayerColorPseudo3 = `${assetPathPrefix}/abe2a.svg`;
const imgLayerColorPseudo4 = `${assetPathPrefix}/50272.svg`;
const imgLayerColorPseudo5 = `${assetPathPrefix}/1ba8a.svg`;
const imgArrowsTrendingUp = `${assetPathPrefix}/f67fa.svg`;

function BlockHeader({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col items-start justify-center py-[8px] relative w-[1062px]"} data-node-id="17:1888" data-name="Block header / Воронка">
      <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-node-id="17:1889" data-name="container">
        <div className="content-stretch flex items-center relative rounded-[10px] shrink-0" data-node-id="17:1890" data-name="title">
          <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[554] leading-[28px] relative shrink-0 text-[22.4px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="17:1891" style={{ fontVariationSettings: '"GRAD" 0' }}>
            Воронка
          </p>
        </div>
        <div className="content-stretch flex items-start relative shrink-0" data-node-id="17:1892" data-name="actions">
          <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip relative rounded-[10px] shrink-0" data-node-id="17:1893" data-name="❖ RITM-Chips/Grayscale/MD">
            <div className="content-stretch flex items-center justify-center px-[10px] py-[6px] relative shrink-0" data-node-id="I17:1893;2150:6980" data-name="layer-chips">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:1893;2150:6981" data-name="chips-icon-leading">
                <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I17:1893;2150:6984" style={{ maskImage: `url("${imgLayerColorPseudo}")` }} data-name="layer_color_pseudo" />
              </div>
              <div className="content-stretch flex flex-col items-center justify-center px-[6px] py-[3px] relative shrink-0" data-node-id="I17:1893;2150:6985" data-name="chips-labels">
                <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:1893;2150:6986" data-name="symbol_sm_pseudo">
                  <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:1893;2150:6987" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                    <p className="leading-[16px]">Экспорт</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MainContent() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pt-[24px] relative size-full" data-node-id="17:4488" data-name="Main content">
      <div className="bg-white content-stretch flex h-[36px] items-start justify-between relative shrink-0 w-full" data-node-id="17:4489" data-name="Main controls">
        <div className="bg-[#f0f0f2] content-stretch flex items-center overflow-clip p-[3px] relative rounded-[10px] shrink-0 w-[400px]" data-node-id="I17:4489;87:56536" data-name="❖ RITM Segment Control/MD">
          <div className="bg-[rgba(128,128,128,0)] content-stretch flex flex-[1_0_0] items-center justify-center min-h-[30px] min-w-[30px] overflow-clip px-[7px] py-[4px] relative rounded-[7px]" data-node-id="I17:4489;87:56536;101:12585" data-name="❖ RITM-Segment">
            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start justify-center min-w-px px-[6px] relative" data-node-id="I17:4489;87:56536;101:12585;453:1105" data-name="segment-text">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I17:4489;87:56536;101:12585;453:1106" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-center text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4489;87:56536;101:12585;453:1107" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Сводка</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white content-stretch flex flex-[1_0_0] items-center justify-center min-h-[30px] min-w-[30px] overflow-clip px-[7px] py-[4px] relative rounded-[7px]" data-node-id="I17:4489;87:56536;101:12586" data-name="❖ RITM-Segment">
            <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start justify-center min-w-px px-[6px] relative" data-node-id="I17:4489;87:56536;101:12586;453:1081" data-name="segment-text">
              <div className="content-stretch flex flex-[1_0_0] items-center justify-center min-w-px py-[3px] relative" data-node-id="I17:4489;87:56536;101:12586;453:1082" data-name="symbol_sm_pseudo">
                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-[1_0_0] flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] min-w-px overflow-hidden relative text-[14px] text-black text-center text-ellipsis tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4489;87:56536;101:12586;453:1083" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                  <p className="leading-[16px] overflow-hidden text-ellipsis">Воронка</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I17:4489;87:64504" data-name="Controls">
          <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip relative rounded-[10px] shrink-0" data-node-id="I17:4489;87:56537" data-name="16.02.2026 – 22.02.2026">
            <div className="content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip px-[10px] py-[6px] relative shrink-0" data-node-id="I17:4489;87:56537;5127:20403" data-name="layer-chips">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4489;87:56537;5127:20404" data-name="chips-icon-leading">
                <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I17:4489;87:56537;5127:20407" style={{ maskImage: `url("${imgLayerColorPseudo1}")` }} data-name="layer_color_pseudo" />
              </div>
              <div className="content-stretch flex items-center justify-center px-[6px] py-[3px] relative shrink-0" data-node-id="I17:4489;87:56537;5127:20408" data-name="chips-labels">
                <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4489;87:56537;8002:9316" data-name="label">
                  <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4489;87:56537;5127:20409" data-name="symbol_sm_pseudo">
                    <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4489;87:56537;5127:20410" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                      <p className="leading-[16px]">16.02.2026 – 22.02.2026</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip relative shrink-0" data-node-id="I17:4489;87:56537;5457:22278" data-name="❖ RITM-Symbol-Action/Expand">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="I17:4489;87:56537;5457:22278;5149:11398" data-name="action-icon">
                  <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I17:4489;87:56537;5457:22278;5149:11401" style={{ maskImage: `url("${imgLayerColorPseudo2}")` }} data-name="layer_color_pseudo" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[36px] min-w-[36px] overflow-clip relative rounded-[10px] shrink-0" data-node-id="I17:4489;100:99838" data-name="❖ RITM-Chips/Grayscale/MD">
            <div className="content-stretch flex items-center justify-center px-[10px] py-[6px] relative shrink-0" data-node-id="I17:4489;100:99838;2150:6980" data-name="layer-chips">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4489;100:99838;2150:6981" data-name="chips-icon-leading">
                <div className="absolute bg-black inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_-0.006px] mask-size-[16px_16.006px]" data-node-id="I17:4489;100:99838;2150:6984" style={{ maskImage: `url("${imgLayerColorPseudo3}")` }} data-name="layer_color_pseudo" />
              </div>
              <div className="content-stretch flex flex-col items-center justify-center px-[6px] py-[3px] relative shrink-0" data-node-id="I17:4489;100:99838;2150:6985" data-name="chips-labels">
                <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4489;100:99838;2150:6986" data-name="symbol_sm_pseudo">
                  <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4489;100:99838;2150:6987" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                    <p className="leading-[16px]">Сравнить</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f6f6f8] content-stretch flex flex-col items-start p-[4px] relative rounded-[14px] shrink-0 w-full" data-node-id="17:4490" data-name="Воронка">
        <div className="content-stretch flex h-[68px] items-center justify-between p-[16px] relative shrink-0 w-full" data-node-id="17:4491" data-name="Header">
          <BlockHeader className="content-stretch flex flex-[1_0_0] flex-col h-full items-start justify-center min-w-px py-[8px] relative" />
        </div>
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="17:4493" data-name="Factoids + Graph">
          <div className="bg-white content-stretch flex flex-col items-start py-[12px] relative rounded-bl-[12px] rounded-br-[12px] rounded-tl-[20px] rounded-tr-[20px] shrink-0 w-full" data-node-id="17:4494" data-name="Factoids">
            <div className="content-stretch flex flex-col items-start px-[16px] relative shrink-0 w-full" data-node-id="17:4495" data-name="funnel">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="17:4496" data-name="Воронка">
                <div className="border-[#f0f0f2] border-b border-solid content-stretch flex flex-col items-start pb-[32px] relative shrink-0 w-full" data-node-id="17:4497" data-name="Step">
                  <div className="content-stretch flex gap-[24px] h-[60px] items-center relative shrink-0 w-full" data-node-id="17:4498" data-name="raw">
                    <div className="content-stretch flex items-start relative shrink-0 w-[140px]" data-node-id="17:4499" data-name="🔴 sb-text">
                      <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4499;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                        <p className="leading-[24px]">Показы</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-[400px]" data-node-id="17:4500" data-name="bars">
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[400px]" data-node-id="17:4501">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#9c45fd] h-[400px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[392px]" data-node-id="17:4502">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#ead1ff] h-[392px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-white content-stretch flex flex-col h-[60px] items-start justify-center relative shrink-0 w-[140px]" data-node-id="17:4506" data-name="numbers">
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="17:4507" data-name="metric + trend">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4507;84:25481" data-name="metric">
                          <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[22.4px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4507;84:25482" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            <p className="leading-[28px]">29 231</p>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4507;84:25483" data-name="trend-mark">
                          <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[20px] min-w-[20px] overflow-clip px-[3px] py-[2px] relative rounded-[16px] shrink-0" data-node-id="I17:4507;84:25483;23:41893" data-name="❖ RITM-Tag/Status/XXS">
                            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4507;84:25483;23:41893;4193:965" data-name="tag-icon-leading">
                              <div className="absolute bg-[#22c55e] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[14px_14px]" data-node-id="I17:4507;84:25483;23:41893;4193:968" style={{ maskImage: `url("${imgLayerColorPseudo4}")` }} data-name="layer_color_pseudo" />
                            </div>
                            <div className="content-stretch flex flex-col items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4507;84:25483;23:41893;4193:969" data-name="tag-labels">
                              <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4507;84:25483;23:41893;4193:970" data-name="symbol_sm_pseudo">
                                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#22c55e] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4507;84:25483;23:41893;4193:971" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                                  <p className="leading-[14px]">0.6%</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="17:4508" data-name="metric + trend">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4508;84:25481" data-name="metric">
                          <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[#757382] text-[22.4px] tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4508;84:25482" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            <p className="leading-[28px]">29 003</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-[#f0f0f2] border-b border-solid content-stretch flex flex-col gap-[12px] items-start justify-center py-[32px] relative shrink-0 w-full" data-node-id="17:4510" data-name="Step">
                  <div className="content-stretch flex gap-[24px] h-[60px] items-center relative shrink-0 w-full" data-node-id="17:4511" data-name="raw">
                    <div className="content-stretch flex items-start relative shrink-0 w-[140px]" data-node-id="17:4512" data-name="🔴 sb-text">
                      <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4512;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                        <p className="leading-[24px]">Клики</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-[400px]" data-node-id="17:4513" data-name="bars">
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[154px]" data-node-id="17:4514">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#9c45fd] h-[154px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[200px]" data-node-id="17:4515">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#ead1ff] h-[200px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                    </div>
                    <div className="bg-white content-stretch flex flex-col h-[60px] items-start justify-center relative shrink-0 w-[140px]" data-node-id="17:4516" data-name="numbers">
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="17:4517" data-name="metric + trend">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4517;84:25481" data-name="metric">
                          <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[22.4px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4517;84:25482" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            <p className="leading-[28px]">83</p>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4517;84:25483" data-name="trend-mark">
                          <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[20px] min-w-[20px] overflow-clip px-[3px] py-[2px] relative rounded-[16px] shrink-0" data-node-id="I17:4517;84:25483;23:41893" data-name="❖ RITM-Tag/Status/XXS">
                            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4517;84:25483;23:41893;4193:965" data-name="tag-icon-leading">
                              <div className="absolute bg-[#22c55e] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[14px_14px]" data-node-id="I17:4517;84:25483;23:41893;4193:968" style={{ maskImage: `url("${imgLayerColorPseudo4}")` }} data-name="layer_color_pseudo" />
                            </div>
                            <div className="content-stretch flex flex-col items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4517;84:25483;23:41893;4193:969" data-name="tag-labels">
                              <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4517;84:25483;23:41893;4193:970" data-name="symbol_sm_pseudo">
                                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#22c55e] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4517;84:25483;23:41893;4193:971" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                                  <p className="leading-[14px]">12.1%</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="17:4518" data-name="metric + trend">
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4518;84:25481" data-name="metric">
                          <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[#757382] text-[22.4px] tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4518;84:25482" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            <p className="leading-[28px]">78</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 pl-[164px] top-[-14px] w-[1344px]" data-node-id="17:4522" data-name=".Conversion Raw">
                    <div className="bg-[#f0f0f2] content-stretch flex items-center justify-between overflow-clip pl-[6px] pr-[4px] py-[4px] relative rounded-[16px] shrink-0 w-[300px]" data-node-id="I17:4522;49:32488" data-name=".Conversion Chip">
                      <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4522;49:32488;49:32148" data-name="wrapper-label">
                        <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4522;49:32488;49:32149" style={{ fontVariationSettings: '"GRAD" 0' }}>
                          Конверcия в клики:
                        </p>
                      </div>
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I17:4522;49:32488;49:32150" data-name="% + trend">
                        <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4522;49:32488;49:32151" data-name="wrapper-label">
                          <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4522;49:32488;49:32152" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            7.0%
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4522;49:32488;49:32161" data-name="trend-mark">
                          <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[20px] min-w-[20px] overflow-clip px-[3px] py-[2px] relative rounded-[16px] shrink-0" data-node-id="I17:4522;49:32488;49:32161;23:42043" data-name="❖ RITM-Tag/Status/XXS">
                            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4522;49:32488;49:32161;23:42043;4193:965" data-name="tag-icon-leading">
                              <div className="absolute bg-[#ef4444] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[14px_14px]" data-node-id="I17:4522;49:32488;49:32161;23:42043;4193:968" style={{ maskImage: `url("${imgLayerColorPseudo5}")` }} data-name="layer_color_pseudo" />
                            </div>
                            <div className="content-stretch flex flex-col items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4522;49:32488;49:32161;23:42043;4193:969" data-name="tag-labels">
                              <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4522;49:32488;49:32161;23:42043;4193:970" data-name="symbol_sm_pseudo">
                                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#ef4444] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4522;49:32488;49:32161;23:42043;4193:971" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                                  <p className="leading-[14px]">7.3 п. п.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-[#f0f0f2] border-b border-solid content-stretch flex flex-col gap-[12px] items-start py-[32px] relative shrink-0 w-full" data-node-id="17:4523" data-name="Step">
                  <div className="content-stretch flex gap-[24px] h-[60px] items-center relative shrink-0 w-full" data-node-id="17:4524" data-name="raw">
                    <div className="content-stretch flex items-start relative shrink-0 w-[140px]" data-node-id="17:4525" data-name="🔴 sb-text">
                      <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4525;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                        <p className="leading-[24px]">Корзины</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-[400px]" data-node-id="17:4526" data-name="bars">
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[100px]" data-node-id="17:4527">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#9c45fd] h-[100px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[48px]" data-node-id="17:4528">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#ead1ff] h-[48px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[140px]" data-node-id="17:4529" data-name="numbers">
                      <div className="content-stretch flex flex-col items-start relative rounded-[8px] shrink-0" data-node-id="17:4530" data-name="factoid">
                        <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="I17:4530;4404:19090" data-name="metric">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4530;4404:19091" data-name="🟢sb-text">
                            <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4530;4404:19091;6:130" style={{ fontVariationSettings: '"GRAD" 0' }}>
                              <p className="leading-[24px]">33</p>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4530;4404:19092" data-name="chips - rek">
                            <div className="content-stretch flex items-center justify-center overflow-clip py-[2px] relative rounded-[4px] shrink-0" data-node-id="I17:4530;4404:19092;57193:92139" data-name="🟢 sb-chips">
                              <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4530;4404:19092;57193:92139;1816:17077" data-name="wrapper-label">
                                <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[554] leading-[16px] relative shrink-0 text-[#767386] text-[11.2px] tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4530;4404:19092;57193:92139;1816:17078" style={{ fontVariationSettings: '"GRAD" 0' }}>
                                  0.0%
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative rounded-[8px] shrink-0" data-node-id="17:4531" data-name="factoid">
                        <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="I17:4531;4404:19090" data-name="metric">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4531;4404:19091" data-name="🔴 sb-text">
                            <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[#77767e] text-[16.8px] tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4531;4404:19091;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                              <p className="leading-[24px]">33</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col items-start left-0 pl-[164px] top-[110px] w-[1344px]" data-node-id="17:4535" data-name=".Conversion Raw">
                    <div className="bg-[#f0f0f2] content-stretch flex items-center justify-between overflow-clip pl-[6px] pr-[4px] py-[4px] relative rounded-[16px] shrink-0 w-[300px]" data-node-id="I17:4535;49:32488" data-name=".Conversion Chip">
                      <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4535;49:32488;49:32148" data-name="wrapper-label">
                        <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4535;49:32488;49:32149" style={{ fontVariationSettings: '"GRAD" 0' }}>
                          Конверcия в заказ:
                        </p>
                      </div>
                      <div className="content-stretch flex items-center relative shrink-0" data-node-id="I17:4535;49:32488;49:32150" data-name="% + trend">
                        <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4535;49:32488;49:32151" data-name="wrapper-label">
                          <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4535;49:32488;49:32152" style={{ fontVariationSettings: '"GRAD" 0' }}>
                            9.1%
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4535;49:32488;49:32161" data-name="trend-mark">
                          <div className="bg-[rgba(128,128,128,0)] content-stretch flex items-center justify-center min-h-[20px] min-w-[20px] overflow-clip px-[3px] py-[2px] relative rounded-[16px] shrink-0" data-node-id="I17:4535;49:32488;49:32161;23:42043" data-name="❖ RITM-Tag/Status/XXS">
                            <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4535;49:32488;49:32161;23:42043;4193:965" data-name="tag-icon-leading">
                              <div className="absolute bg-[#ef4444] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[14px_14px]" data-node-id="I17:4535;49:32488;49:32161;23:42043;4193:968" style={{ maskImage: `url("${imgLayerColorPseudo5}")` }} data-name="layer_color_pseudo" />
                            </div>
                            <div className="content-stretch flex flex-col items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4535;49:32488;49:32161;23:42043;4193:969" data-name="tag-labels">
                              <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4535;49:32488;49:32161;23:42043;4193:970" data-name="symbol_sm_pseudo">
                                <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#ef4444] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4535;49:32488;49:32161;23:42043;4193:971" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                                  <p className="leading-[14px]">3.9 п. п.</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start pb-[8px] pt-[32px] relative shrink-0 w-full" data-node-id="17:4536" data-name="Step">
                  <div className="content-stretch flex gap-[24px] h-[60px] items-center relative shrink-0 w-full" data-node-id="17:4537" data-name="raw">
                    <div className="content-stretch flex items-start relative shrink-0 w-[140px]" data-node-id="17:4538" data-name="🔴 sb-text">
                      <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4538;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                        <p className="leading-[24px]">Заказы</p>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center relative shrink-0 w-[400px]" data-node-id="17:4539" data-name="bars">
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[37px]" data-node-id="17:4540">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#9c45fd] h-[37px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                      <div className="flex h-[21px] items-center justify-center relative shrink-0 w-[50px]" data-node-id="17:4541">
                        <div className="flex-none rotate-90">
                          <div className="bg-[#ead1ff] h-[50px] relative rounded-[4px] w-[21px]" data-name="only-dev-stripe-fragment" />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2px] h-full items-start justify-center relative shrink-0 w-[140px]" data-node-id="17:4542" data-name="numbers">
                      <div className="content-stretch flex flex-col items-start justify-center relative rounded-[8px] shrink-0" data-node-id="17:4543" data-name="factoid">
                        <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="I17:4543;4404:19090" data-name="metric">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4543;4404:19091" data-name="🟢sb-text">
                            <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[554] justify-center leading-[0] relative shrink-0 text-[16.8px] text-black tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4543;4404:19091;6:130" style={{ fontVariationSettings: '"GRAD" 0' }}>
                              <p className="leading-[24px]">19</p>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4543;4404:19092" data-name="chips - rek">
                            <div className="content-stretch flex items-center justify-center overflow-clip py-[2px] relative rounded-[4px] shrink-0" data-node-id="I17:4543;4404:19092;57193:92125" data-name="🟢 sb-chips">
                              <div className="max-h-[20px] relative shrink-0 size-[12px]" data-node-id="I17:4543;4404:19092;57193:92125;1816:16284" data-name="arrows / trending-up">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowsTrendingUp} />
                              </div>
                              <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4543;4404:19092;57193:92125;1816:16285" data-name="wrapper-label">
                                <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[554] leading-[16px] relative shrink-0 text-[#199854] text-[11.2px] tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4543;4404:19092;57193:92125;1816:16286" style={{ fontVariationSettings: '"GRAD" 0' }}>
                                  18.8%
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative rounded-[8px] shrink-0" data-node-id="17:4544" data-name="factoid">
                        <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="I17:4544;4404:19090" data-name="metric">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4544;4404:19091" data-name="🔴 sb-text">
                            <div className="[word-break:break-word] flex flex-col font-['Google_Sans_Variable:Bold'] font-[436] justify-center leading-[0] relative shrink-0 text-[#77767e] text-[16.8px] tracking-[0.4px] whitespace-nowrap" data-node-id="I17:4544;4404:19091;6:124" style={{ fontVariationSettings: '"GRAD" 0' }}>
                              <p className="leading-[24px]">14</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 pl-[164px] top-[202px] w-[1344px]" data-node-id="17:4560" data-name=".Conversion Raw">
                  <div className="bg-[#f0f0f2] content-stretch flex items-center justify-between overflow-clip pl-[6px] pr-[4px] py-[4px] relative rounded-[16px] shrink-0 w-[300px]" data-node-id="I17:4560;49:32488" data-name=".Conversion Chip">
                    <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4560;49:32488;49:32148" data-name="wrapper-label">
                      <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4560;49:32488;49:32149" style={{ fontVariationSettings: '"GRAD" 0' }}>
                        Конверcия в корзину:
                      </p>
                    </div>
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I17:4560;49:32488;49:32150" data-name="% + trend">
                      <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4560;49:32488;49:32151" data-name="wrapper-label">
                        <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[14px] text-black tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4560;49:32488;49:32152" style={{ fontVariationSettings: '"GRAD" 0' }}>
                          11.1%
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I17:4560;49:32488;49:32161" data-name="trend-mark">
                        <div className="bg-[#f0f0f2] content-stretch flex items-center justify-center min-h-[20px] min-w-[20px] overflow-clip px-[3px] py-[2px] relative rounded-[16px] shrink-0" data-node-id="I17:4560;49:32488;49:32161;23:41893" data-name="❖ RITM-Tag/Status/XXS">
                          <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I17:4560;49:32488;49:32161;23:41893;4193:965" data-name="tag-icon-leading">
                            <div className="absolute bg-[#22c55e] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[14px_14px]" data-node-id="I17:4560;49:32488;49:32161;23:41893;4193:968" style={{ maskImage: `url("${imgLayerColorPseudo4}")` }} data-name="layer_color_pseudo" />
                          </div>
                          <div className="content-stretch flex flex-col items-center justify-center px-[4px] relative shrink-0" data-node-id="I17:4560;49:32488;49:32161;23:41893;4193:969" data-name="tag-labels">
                            <div className="content-stretch flex flex-col items-center justify-center py-[3px] relative shrink-0" data-node-id="I17:4560;49:32488;49:32161;23:41893;4193:970" data-name="symbol_sm_pseudo">
                              <div className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] flex flex-col font-['Google_Sans_Variable:Medium'] font-medium justify-center leading-[0] relative shrink-0 text-[#22c55e] text-[11.2px] text-center tracking-[0.2px] whitespace-nowrap" data-node-id="I17:4560;49:32488;49:32161;23:41893;4193:971" style={{ fontVariationSettings: '"GRAD" 0, "opsz" 18' }}>
                                <p className="leading-[14px]">2.1 п. п.</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-start flex flex-wrap gap-[24px] h-[44px] items-start px-[16px] py-[12px] relative shrink-0 w-[1062px]" data-node-id="17:4561" data-name="Legend">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I17:4561;103:107750" data-name="legend 1">
                <div className="bg-[#9c45fd] relative rounded-[4px] shrink-0 size-[8px]" data-node-id="I17:4561;103:107751" data-name="Marker" />
                <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[#757382] text-[14px] tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4561;103:107752" style={{ fontVariationSettings: '"GRAD" 0' }}>
                  16.02.2026 – 22.02.2026
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="I17:4561;103:107753" data-name="legend 2">
                <div className="bg-[#ec4899] relative rounded-[4px] shrink-0 size-[8px]" data-node-id="I17:4561;103:107754" data-name="Marker" />
                <p className="[word-break:break-word] font-['Google_Sans_Variable:Bold'] font-[436] leading-[20px] relative shrink-0 text-[#757382] text-[14px] tracking-[0.3px] whitespace-nowrap" data-node-id="I17:4561;103:107755" style={{ fontVariationSettings: '"GRAD" 0' }}>
                  Прошлый период (08.04.25–15.04.25)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}