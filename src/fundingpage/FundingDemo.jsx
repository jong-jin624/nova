import React from "react";
import './FundingCdemo.css';


function FundingDemo() {

    return (

        <div>

            <div className="menu">

                <span>전체목록</span>
                <span>등록하기</span>
                <span>카테고리</span>
                <span>인기순</span>
                <span>내 펀딩</span>
            </div>
            
            <div class="main">
                <p class="explan">공공시설 개선 현황</p>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
                <div class="img">이미지</div>
            </div>




            <div class="idea">여러분 동네, 개선이 필요한 공공시설이 있나요?</div>
            <div class="register">민원/개선 제안 등록하기</div>
        </div>
    )


}

export default FundingDemo;