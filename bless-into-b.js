const tutorialSteps = [
    {
        title: "1. 登入說明",
        content: `
           <p>BLESS 有帳號密碼限制，已透過信件提供給您。</p>
           <p>若有疑問請洽研究單位。</p>
            <div class="img-placeholder">
                <img src="./image/login.png" alt="登入畫面" style="width:100%; border-radius:8px;">
            </div>
        `
    },
    {
        title: "2. 功能導覽",
        content: `
            <p>✍️ <b>本日任務（心理位移書寫）</b>：研究期間<b>每週請至少完成兩次書寫</b>透過轉換不同的人稱視角書寫，幫助您梳理情緒，全程約需 10 分鐘。</p>
            <div class="img-placeholder">
                <img src="./image/2..png" alt="功能導覽" style="width:100%; border-radius:8px;">
            </div>
        `
    },
    {
        title: "3-1. 選擇事件",
        content: `
            <p>在開始書寫前，請先回想一件近期讓您產生明顯情緒的具體事件。記錄下當時最真實的感受，這能幫助您進入接下來的位移練習。</p>
            <div class="img-placeholder">
                <img src="./image/3-2..png" alt="功能導覽" style="width:100%; border-radius:8px;">
            </div>
        `
    },
    {
        title: "3-2. 心理位移書寫流程",
        content: `
            <p>請跟隨系統引導進行五個階段的書寫。<b>為確保練習效果，每個位格請至少書寫 20 字：</b></p>
            <ol>
                <li><b>第一人稱「我」：</b> 以「我」的角度，抒發當日或最近發生的具體事件。</li>
                <div class="img-placeholder">
                    <img src="./image/2-1..png" alt="功能導覽" style="width:100%; border-radius:8px;">
                </div>
                <li><b>第二人稱「你」：</b> 將主詞換成「你」，重新書寫同一事件。</li>
                <div class="img-placeholder">
                    <img src="./image/2-2..png" alt="功能導覽" style="width:100%; border-radius:8px;">
                </div>
                <li><b>第三人稱「他」：</b> 將主詞換成「他」，重新書寫同一事件。</li>
                <div class="img-placeholder">
                    <img src="./image/2-3..png" alt="功能導覽" style="width:100%; border-radius:8px;">
                </div>
                <li><b>回歸人稱「我」：</b> <b>【重要】</b>此階段請描述「此刻當下」的心情與感受，而非事件本身。</li>
                <div class="img-placeholder">
                    <img src="./image/2-4..png" alt="功能導覽" style="width:100%; border-radius:8px;">
                </div>
                <li><b>所思所想（比較）：</b> 針對「我、你、他」三種不同位格進行比較，分享轉換過程中的感受與想法。</li>
                <div class="img-placeholder">
                    <img src="./image/2-5..png" alt="功能導覽" style="width:100%; border-radius:8px;">
                </div>
            </ol>
            <p><b>✨ 練習後的覺察：</b><br>
            完整完成約 10 分鐘的書寫旅程後，我們會請您<b>再次記錄當下的情緒感受</b>。透過這趟深度的位格轉換，觀察情緒如何流動與沉澱。」</p>
        `
    },
    {
        title: "4. 參與獎勵與計算說明",
        content: `
            <p>感謝你參與本研究。為了保障你的權益並回饋你的投入，請留意以下規則：</p>
            
            <p><b>🎁 基本獎勵：</b><br>
            凡依照流程完成研究（含<b>每週至少完成 2 篇</b>「心理位移書寫」）者，即可獲得 <b>500 元</b>參與費。</p>

            <p><b>✨ 加碼抽獎：</b><br>
            研究期間若有<b>任意兩週</b>的練習時長達 <b>50 分鐘（含）以上</b>，即可獲得 <b>1,000 元</b>加碼獎勵金的抽獎資格（共 4 名）。</p>

            <hr style="border: 0; border-top: 1px dashed #ccc; margin: 15px 0;">

            <p><b>📊 抽獎資格如何達成？【 每篇書寫 = 10 分鐘 】</b><br>
            達成每週 50 分鐘（即完成 5 篇書寫）的計算方式如下：</p>
            <ul>
                <li><b>核心目標：</b>每週完成 <b>5 篇</b>「心理位移書寫」。</li>
                <li><b>一些書寫的小建議：</b><br>
                雖然一天寫很多篇也可以累計時數，但<b>「每天一點點」的練習，比一次寫很多更能在心裡留下安定的感覺</b>。建議可以每天都來練習書寫喔！</li>
                <li><b>💾 關於存檔的溫馨提醒：</b><br>
                由於系統有時可能因網路波動而未自動存取內容，<b>若擔心辛苦撰寫的內容消失，建議您可以先在個人記事本撰寫後，再複製貼上至系統中</b>，以保障您的參與進度。</li>
            </ul>

            <p><b>💡 溫馨提醒：</b><br>
            本研究採匿名形式，資料繳交後無法刪除。您可以自由決定參與或隨時退出，無需感到壓力。請在放鬆且專注的狀態下，開啟這段自我照顧的旅程。</p>
        `
    },
];

let currentStep = 0;
const stepTitle = document.getElementById('step-title');
const stepContent = document.getElementById('step-content');
const progressText = document.getElementById('progress-text');
const nextBtn = document.getElementById('next-btn');

function updateStep() {
    stepTitle.innerText = tutorialSteps[currentStep].title;
    stepContent.innerHTML = tutorialSteps[currentStep].content;
    progressText.innerText = `Step ${currentStep + 1} / ${tutorialSteps.length}`;
    
    // 當到達最後一頁導覽時，按鈕文字改為「進入小測驗」
    nextBtn.innerText = (currentStep === tutorialSteps.length - 1) ? "進入小測驗" : "下一步";
}

updateStep();

nextBtn.addEventListener('click', () => {
    if (currentStep < tutorialSteps.length - 1) {
        currentStep++;
        updateStep();
        // 切換步驟時，自動捲動回頂部，方便閱讀長內容
        window.scrollTo(0, 0); 
    } else {
        // 隱藏導覽區塊，顯示測驗區塊
        document.getElementById('tutorial-box').classList.add('hidden');
        document.getElementById('quiz-box').classList.remove('hidden');
        window.scrollTo(0, 0);
    }
});

document.getElementById('submit-btn').addEventListener('click', () => {
    // 獲取五題的選取值
    const q1 = document.querySelector('input[name="q1"]:checked')?.value;
    const q2 = document.querySelector('input[name="q2"]:checked')?.value;
    const q3 = document.querySelector('input[name="q3"]:checked')?.value;
    const q4 = document.querySelector('input[name="q4"]:checked')?.value;
    const q5 = document.querySelector('input[name="q5"]:checked')?.value;

    // 定義正確答案
    // Q1: B (連錯3次降難度)
    // Q2: A (每天限一次約10分)
    // Q3: B (激發情感暖身)
    // Q4: B (平時可練習)
    // Q5: A (小明：2次任務+3次急救包共50分)
    const isCorrect = (
        q1 === "B" && 
        q2 === "A" && 
        q3 === "B" && 
        q4 === "B" && 
        q5 === "A"
    );

    if (isCorrect) {
        // 全對：隱藏測驗，顯示成功進入畫面
        document.getElementById('quiz-box').classList.add('hidden');
        document.getElementById('error-hint').classList.add('hidden');
        document.getElementById('success-box').classList.remove('hidden');
        
        // 這裡可以加入跳轉頁面的邏輯，例如：
        // setTimeout(() => { window.location.href = 'main_page.html'; }, 2000);
    } else {
        // 有錯：顯示錯誤提示
        document.getElementById('error-hint').classList.remove('hidden');
        // 視需求可以加上震動效果或捲動到提示文字
        document.getElementById('error-hint').scrollIntoView({ behavior: 'smooth' });
    }
});