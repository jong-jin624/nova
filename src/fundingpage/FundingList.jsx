import React from "react";
import "./Funding.css";

function FundingList() {
    const fundings = [
        {
            id: 1,
            title: "불당동 놀이터 리뉴얼 프로젝트",
            rate: 64,
            imgPath: "/images/fundingpage/funding1.jpg"
        },
        {
            id: 2,
            title: "자전거 도로 야간 조명 설치",
            rate: 74,
            imgPath: "/images/fundingpage/funding2.jpg"
        },
        {
            id: 3,
            title: "공원 벤치 교체 프로젝트",
            rate: 38,
            imgPath: "/images/fundingpage/funding3.jpg"
        },
        {
            id: 4,
            title: "주민 쉼터 조명 개선 프로젝트",
            rate: 52,
            imgPath: "/images/fundingpage/funding4.jpg"
        },
        {
            id: 5,
            title: "도시 화단 정비 및 식재 프로젝트",
            rate: 20,
            imgPath: "/images/fundingpage/funding5.jpg"
        },
        {
            id: 6,
            title: "초등학교 안전 울타리 설치",
            rate: 87,
            imgPath: "/images/fundingpage/funding6.jpg"
        },
        {
            id: 7,
            title: "스쿨존 횡단보도 LED 안전표시 설치",
            rate: 46,
            imgPath: "/images/fundingpage/funding7.jpg"
        },
        {
            id: 8,
            title: "작은 도서관 환경 개선 프로젝트",
            rate: 12,
            imgPath: "/images/fundingpage/funding8.jpg"
        },
        {
            id: 9,
            title: "노후 체육시설 보수 프로젝트",
            rate: 58,
            imgPath: "/images/fundingpage/funding9.jpg"
        },
        {
            id: 10,
            title: "공공 시설물 CCTV 개선 프로젝트",
            rate: 100,
            imgPath: "/images/fundingpage/funding10.jpg"
        }
    ];

    return (
        <div>
            <nav className="menu">
                <a href="/all-list">전체목록</a>
                <a href="/my-fund">나의 펀딩</a>
                <a href="/categories">카테고리</a>
                <a href="/popular">인기순</a>
                <a href="/funding">후원하기</a>
                <a href="/register">등록하기</a>
            </nav>

            <section className="funding-container">
                <h1>공공시설 개선 현황</h1>
                <hr />


                <div className="funding-grid">
                    {fundings.map((item) => (
                        <div
                            key={item.id}
                            className="funding-card"
                            onClick={() => (window.location.href = `/funding/${item.id}`)}
                        >
                            <img src={item.imgPath} alt={item.title} />
                            <h3>{item.title}</h3>
                            <p>모금률 {item.rate}%</p>

                            <div className="bar">
                                <span style={{ width: `${item.rate}%` }}></span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="more-actions">
                    <a href="/funding/more" className="more-btn">
                        더보기
                    </a>
                </div>
                <p className="comment">여러분 동네, 개선이 필요한 공공시설이 있나요?</p>
                <div className="register-actions">
                    <a href="/funding/create" className="create-btn">
                        + 펀딩 등록하기
                    </a>
                </div>


            </section>
        </div>
    );
}

export default FundingList;
