import { getTranslations } from "next-intl/server";

export default async function GuidePage() {
  const t = await getTranslations("nav");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-white">{t("guide")}</h1>
      <div className="prose prose-invert prose-amber mt-10 max-w-none">
        <h2>이용 가이드</h2>
        <p>
          VIP 투어 서비스 이용 방법을 안내합니다. 아래의 단계를 따라 간편하게
          예약하실 수 있습니다.
        </p>

        <h3>1단계: 상담 문의</h3>
        <p>
          카카오톡 또는 텔레그램으로 원하시는 여행 날짜, 인원, 선호 서비스를
          알려주세요.
        </p>

        <h3>2단계: 맞춤 일정 설계</h3>
        <p>
          전문 컨설턴트가 고객님의 취향과 예산에 맞춰 100% 맞춤 일정을
          설계합니다.
        </p>

        <h3>3단계: 견적 확인 & 예약</h3>
        <p>
          상세 견적을 확인하신 후 예약을 확정하시면, 나머지는 저희가
          준비합니다.
        </p>

        <h3>4단계: 여행 즐기기</h3>
        <p>
          현지 전문 가이드와 함께 최고급 VIP 서비스를 편안하게 즐기세요.
        </p>
      </div>
    </div>
  );
}
