// =================================================================
// 1. 初期設定とグローバル変数の定義
// =================================================================

// 参加者の一意のIDを生成・保持 (ユーザー入力またはランダム仮ID)
let userId = localStorage.getItem('bingoUserId') || 'user_' + Date.now() + Math.floor(Math.random() * 10000);

// ★★★ ここが自治体リストのデフォルト値です (9個以上必須) ★★★
// setup.htmlでFirestoreに設定が保存されている場合は、起動時にそちらで上書きされます
let targetPrefectures = [
  "札幌市", "常総市", "土浦市", "石岡市", "つくば市",
  "栃木市", "佐野市", "高崎市", "さいたま市", "三郷市",
  "蓮田市", "鴻巣市", "狭山市", "市川市", "柏市",
  "松戸市", "浦安市", "多摩市", "世田谷区", "清瀬市",
  "品川区", "練馬区", "杉並区", "葛飾区", "目黒区",
  "文京区", "墨田区", "新宿区", "港区", "台東区",
  "横浜市", "箱根町", "鎌倉市", "小千谷市", "高岡市",
  "加賀市", "長野市", "御殿場市", "沼津市", "三重県"
];


// ★★★ ここがクイズリストのデフォルト値です ★★★
// setup.htmlでFirestoreに設定が保存されている場合は、起動時にそちらで上書きされます
let quizList = [
    {
        id: 1,
        question: "クマの出没が全国的に深刻なニュースとなっている。秋田県では、ツキノワグマ情報マップシステムを公開しているが、名称は次のうちどれ？", 
        answer: "ぱー", 
        choices: ["クマソク", "クマナビ", "クマダス"] 
    },
    { 
        id: 2, 
        question: "年始の名物「箱根駅伝」。最もコースが長いのは有名な「華の2区」とその復路の9区で23.1km。では、二番目に長い区間はどこ？", 
        answer: "ぱー", 
        choices: ["1区", "3区", "10区"] 
    },
    { 
        id: 3, 
        question: "次のうち、実在しないパン屋の名前はどれ？", 
        answer: "ぱー", 
        choices: ["わたし入籍します", "くちびるが止まらない", "もう戻れないの"] 
    },
    { 
        id: 4, 
        question: "歴代横綱の在位場所数ランキング、1位は白鳳、2位は北の湖。では、3位は誰？", 
        answer: "ちょき", 
        choices: ["大鵬", "千代の富士", "貴乃花"] 
    },
    { 
        id: 5, 
        question: "今年の流行語大賞に、16年ぶりに現職の首相が発した言葉が選ばれた。初めて現職総理が流行語大賞に選ばれたのは次のうち誰？", 
        answer: "ぐー", 
        choices: ["小渕恵三", "小泉純一郎", "安倍晋三"] 
    },
    { 
        id: 6, 
        question: "今年オーディションにより新メンバーを迎え入れた「timelesz」（旧SexyZone）。現在のメンバー数は？", 
        answer: "ぱー", 
        choices: ["5人", "7人", "8人"] 
    },
    { 
        id: 7, 
        question: "東京2025世界陸上の男子棒高跳優勝者、デュプランティス選手は世界記録を何度更新している？", 
        answer: "ちょき", 
        choices: ["12回", "14回", "16回"] 
    },
    { 
        id: 8, 
        question: "今年の大リーグワールドシリーズは、連覇を目指すドジャースと、32年ぶりの優勝を目指すブルージェイズの対戦でした。次のうち、大リーグで唯一、ワールドシリーズに進出したことがないチームは？", 
        answer: "ぱー", 
        choices: ["ロッキーズ", "パドレス", "マリナーズ"] 
    },
    { 
        id: 9, 
        question: "今年6月に公開された映画「国宝」が、邦画実写の興行収入、歴代1位を記録しました。題材となっている歌舞伎の原型とされる「かぶき踊り」が始まったのはおよそ何年頃？", 
        answer: "ぐー", 
        choices: ["1603年", "1782年", "1476年"] 
    },
    { 
        id: 10, 
        question: "RADWIMPSの20周年トリビュートアルバムに参加していないアーティストは？", 
        answer: "ぐー", 
        choices: ["BUMP OF CHICKEN", "My Hair is Bad", "Mrs. GREEN APPLE"] 
    },
    { 
        id: 11, 
        question: "今年の上半期芥川賞・直木賞（第173回）は、まさかの両賞とも「該当なし」。では、芥川賞直木賞ともに「該当なし」だったのは、今年のものを含めて過去何回あった？", 
        answer: "ぐー", 
        choices: ["6回", "9回", "13回"] 
    },
    { 
        id: 12, 
        question: "今、何問目？", 
        answer: "ちょき", 
        choices: ["11問目", "12問目", "13問目"] 
    },
    { 
        id: 13, 
        question: "大阪・関西万博効果により、特別手当の支給が報じられた会社の中で、1人あたりの支給額が最も高いのはどこ？", 
        answer: "ちょき", 
        choices: ["JR西日本", "大阪メトロ", "近鉄"] 
    },
    { 
        id: 14, 
        question: "株式会社獺祭が販売する超有名日本酒「獺祭」。その名前はある動物の習性に由来します。さて、その動物は？", 
        answer: "ちょき", 
        choices: ["カモシカ", "カワウソ", "タヌキ"] 
    },
    { 
        id: 15, 
        question: "雑煮の餅の形、「東は四角、西は丸」と言われているが、その境目はどこ？", 
        answer: "ぱー", 
        choices: ["飛騨", "諏訪", "関ケ原"] 
    }
];

// ★★★ サンプル：自治体名 → ゆるキャラ画像のマッピング（デフォルト値） ★★★
// setup.htmlで画像パスを設定した場合は、起動時にそちらで上書きされます
// （未設定の自治体は今まで通り文字のみ表示されます）
let prefectureImages = {
    "茨城町": "images/ibaraki.jpg",
    "石岡市": "images/ishioka.jpg",
    "常総市": "images/joso.png",
    "加賀市": "images/shapes/kaga.svg",
    "沼田市": "images/numata.jpg",
    "小千谷市": "images/odiya.jpg",
    "佐野市": "images/sano.png",
    "札幌市": "images/sapporo.png",
    "城里町": "images/shirosato.png",
    "高岡市": "images/takaoka.png",
    "高崎市": "images/shapes/takasaki.svg",
    "栃木市": "images/tochigi.jpg",
    "土浦市": "images/tsuchiura.jpg",
    "つくば市": "images/tsukuba.jpg",
    "蓮田市": "images/hasuda.png",
    "鴻巣市": "images/kounosu.jpg",
    "三郷市": "images/misato.jpg"
};

// 画像の出所表記(自治体名 → 表示する文字)。利用条件で出所明記が求められる自治体用
// setup.htmlで設定した場合は、起動時にそちらで上書きされます
let prefectureImageCredits = {
    "蓮田市": "出典：蓮田市マスコットキャラクター「はすぴぃ」",
    "鴻巣市": "出典：鴻巣市メインキャラクター「ひなちゃん」",
    "三郷市": "出典：三郷市マスコットキャラクター「かいちゃん&つぶちゃん」",
    "札幌市": "出典：札幌市公式サイト(city.sapporo.jp)",
    "小千谷市": "出典：小千谷市公式サイト(city.ojiya.niigata.jp)",
    "高岡市": "出典：高岡市公式サイト(city.takaoka.toyama.jp)",
    "栃木市": "出典：栃木市公式サイト(city.tochigi.lg.jp)",
    "佐野市": "出典：佐野市公式サイト(city.sano.lg.jp)",
    "沼田市": "出典：沼田市公式サイト(city.numata.gunma.jp)",
    "城里町": "出典：城里町公式サイト(town.shirosato.lg.jp)",
    "茨城町": "出典：茨城町公式サイト(town.ibaraki.lg.jp)",
    "土浦市": "出典：土浦市公式サイト(city.tsuchiura.lg.jp)",
    "石岡市": "出典：石岡市公式サイト(city.ishioka.lg.jp)",
    "つくば市": "出典：つくば市公式サイト(city.tsukuba.lg.jp)",
    "常総市": "出典：常総市観光物産協会(joso-kankou.com)",
    "加賀市": "出典：国土数値情報(国土交通省)を加工して作成",
    "高崎市": "出典：国土数値情報(国土交通省)を加工して作成"
};

let currentDrawnPrefectures = [];
let currentQuiz = null;
let quizIndex = 0;
let isJudging = false; // 判定の二重実行(連打・複数タブ)で正解数が二重に加算されるのを防ぐ
let currentRole = 'player';
let autoResultsShown = false; // 参加者全員のビンゴ達成による自動発表が済んだかどうか（親機のみ使用）
let lastKnownDrawnCount = null; // ゲームリセット検知用（子機のみ使用）

// =================================================================
// 2. ユーザーID設定機能
// =================================================================

function setUserId() {
    const inputField = document.getElementById('user-id-field');
    const newId = inputField.value.trim();

    if (newId.length < 2 || newId.length > 15) {
        alert("IDは2文字以上15文字以内で入力してください。");
        return;
    }
    
    localStorage.setItem('bingoUserId', newId);
    alert(`ユーザーIDを「${newId}」に設定しました。`);
    window.location.reload(); 
}

// =================================================================
// 3. 役割判定とUI切り替え (ID表示含む)
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Firestoreに幹事が保存した自治体リスト・クイズ設定があれば読み込んでから初期化する
    loadGameConfig().then(initializeApp);
});

// setup.htmlで保存された設定(config/gameConfig)を読み込み、あればデフォルト値を上書きする
function loadGameConfig() {
    return db.collection('config').doc('gameConfig').get()
        .then(doc => {
            if (!doc.exists) return;
            const data = doc.data();
            if (Array.isArray(data.targetPrefectures) && data.targetPrefectures.length >= 9) {
                targetPrefectures = data.targetPrefectures;
            }
            if (Array.isArray(data.quizList) && data.quizList.length > 0) {
                quizList = data.quizList;
            }
            if (data.prefectureImages && typeof data.prefectureImages === 'object') {
                prefectureImages = data.prefectureImages;
            }
            if (data.prefectureImageCredits && typeof data.prefectureImageCredits === 'object') {
                prefectureImageCredits = data.prefectureImageCredits;
            }
        })
        .catch(error => {
            console.error("ゲーム設定の読み込みに失敗しました。デフォルト設定を使用します:", error);
        });
}

function initializeApp() {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');
    const isDebugMode = urlParams.get('debug') === '1';

    const masterArea = document.getElementById('master-only');
    const playerArea = document.getElementById('player-only');

    // ★★★ 画面分離ロジックを確実に動作させる ★★★
    if (role === 'master') {
        currentRole = 'master';
        if (playerArea) playerArea.style.display = 'none';
        if (masterArea) masterArea.style.display = 'block'; 

// ★★★ 修正箇所：親機起動時のFirebase状態の初期化 ★★★
        gameRef.set({
            isQuizActive: false,
            currentQuizData: null,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true })
        .then(() => {
            console.log("Master mode started. Quiz state initialized on Firebase.");
        })
        .catch(error => {
            console.error("Firebase initialization failed:", error);
        });
        // ★★★ 修正ここまで ★★★

    } else {
        currentRole = 'player';
        if (masterArea) masterArea.style.display = 'none';
        if (playerArea) playerArea.style.display = 'block';
        generateNewCard(); // 子機でのみカードを生成・描画
    }
    // ★★★ 画面分離ロジック終わり ★★★


    // ID入力フィールドの初期化と表示
    const idDisplay = document.getElementById('current-user-id');
    const idField = document.getElementById('user-id-field');
    const setIdButton = document.getElementById('set-id-button'); 
    
    if (idField) {
        idField.value = userId; 
    }

    // IDが設定済みの場合、入力とボタンをロック
    if (userId && !userId.startsWith('user_')) {
        if (idField) {
            idField.readOnly = true;
            idField.style.backgroundColor = '#f0f0f0';
        }
        if (setIdButton) {
            setIdButton.disabled = true;
            setIdButton.textContent = 'ID設定済み';
        }
        if (idDisplay) {
            idDisplay.textContent = `現在のID: ${userId} (設定済み)`;
            idDisplay.style.color = 'darkgreen';
        }
    } else {
        if (idDisplay) {
            idDisplay.textContent = `現在のID: ${userId} (設定ボタンで確定してください)`;
        }
    }
    
    // ★★★ ボタンに関数を安全に紐づけ直す（エラー対策） ★★★
    const drawNextButton = document.getElementById('draw-next-button');
    const triggerButton = document.getElementById('quiz-trigger-button');

    if (drawNextButton) {
        drawNextButton.addEventListener('click', drawNext);
    }
    if (triggerButton) {
        triggerButton.addEventListener('click', triggerQuiz);
    }
    // 回答受付終了ボタンは index.html の onclick で呼ぶ(ここでも紐づけると、1回押すたびに判定が2回実行され、正解数が倍になる)

    const showResultsButton = document.getElementById('show-results-button');
    const resetGameButton = document.getElementById('reset-game-button');
    if (showResultsButton) {
        showResultsButton.addEventListener('click', showFinalResults);
    }
    if (resetGameButton) {
        resetGameButton.addEventListener('click', resetGame);
    }
    const demoResultsButton = document.getElementById('demo-results-button');
    if (demoResultsButton) {
        demoResultsButton.addEventListener('click', showDemoResults);
        demoResultsButton.style.display = isDebugMode ? 'inline-block' : 'none';
    }
    // ★★★ 紐づけ処理終わり ★★★

    // 本番URL(&debug=1なし)では開発者向けの「ゲームをリセット」「最終結果を発表」ボタンを隠す
    if (resetGameButton) {
        resetGameButton.style.display = isDebugMode ? 'inline-block' : 'none';
    }
    if (showResultsButton) {
        showResultsButton.style.display = isDebugMode ? 'inline-block' : 'none';
    }
}

// =================================================================
// 4. 共通機能: Firebaseリアルタイム監視と履歴更新
// =================================================================

gameRef.onSnapshot((doc) => {
    if (doc.exists) {
        const data = doc.data();
        const drawnFromFirebase = data.drawnPrefectures || [];
        
        currentDrawnPrefectures = drawnFromFirebase;
        updateHistoryDisplay(drawnFromFirebase);

        if (data.currentQuizData) {
            currentQuiz = data.currentQuizData; 
        } else {
            currentQuiz = null; 
        }

        // 親機を再読み込みしても、次に出すクイズの番号が先頭に戻らないよう、Firestoreの値を引き継ぐ
        if (currentRole === 'master' && typeof data.nextQuizIndex === 'number') {
            quizIndex = data.nextQuizIndex;
        }
        
        if (currentRole === 'player') {
            // 抽選履歴が「あり」から「なし」に変わったら、ゲームがリセットされたとみなし新しいカードを作る
            if (lastKnownDrawnCount !== null && lastKnownDrawnCount > 0 && drawnFromFirebase.length === 0) {
                resetSavedCard();
                generateNewCard();
            }
            lastKnownDrawnCount = drawnFromFirebase.length;

            handlePlayerQuizUI(data);
            markCardAutomatically(drawnFromFirebase);
        } else if (currentRole === 'master') {
            checkAllPrefecturesDrawn(drawnFromFirebase);
        }
    }
});

// 親機: 自治体がすべて出たら自動で最終結果を表示する
function checkAllPrefecturesDrawn(drawn) {
    if (autoResultsShown) return;
    if (targetPrefectures.length > 0 && drawn.length >= targetPrefectures.length) {
        autoResultsShown = true;
        showFinalResults();
    }
}

function updateHistoryDisplay(drawn) {
    const historyDiv = document.getElementById('history-list');
    if(historyDiv) historyDiv.textContent = drawn.join(' / ') + (drawn.length > 0 ? ' / ' : '');
    showCurrentDraw(drawn[drawn.length - 1] || '---');
}

// #current-drawにテキスト（と、サンプル画像があればマスコット画像）を表示する
function showCurrentDraw(name) {
    const currentDrawElement = document.getElementById('current-draw');
    if (!currentDrawElement) return;
    currentDrawElement.innerHTML = '';

    const imageUrl = prefectureImages[name];
    if (imageUrl) {
        const img = document.createElement('img');
        img.src = imageUrl;
        img.alt = name;
        img.classList.add('draw-mascot');
        currentDrawElement.appendChild(img);
        currentDrawElement.appendChild(document.createElement('br'));
    }
    currentDrawElement.appendChild(document.createTextNode(name));

    // 画像を表示している自治体のうち、出所表記が設定されているものは名前の下に小さく表示する
    const credit = imageUrl ? prefectureImageCredits[name] : null;
    if (credit) {
        const creditEl = document.createElement('div');
        creditEl.classList.add('draw-credit');
        creditEl.textContent = credit;
        currentDrawElement.appendChild(creditEl);
    }
}

function handlePlayerQuizUI(data) {
    const quizSection = document.getElementById('player-quiz-answer-section');
    const message = document.getElementById('player-quiz-message');
    const buttons = quizSection.querySelectorAll('button');
    const blocker = document.getElementById('click-blocker');

    // ★★★ 修正: クイズがアクティブな場合のみ表示処理を行う ★★★
    if (data.isQuizActive === true) {
        // --- クイズ開始時 ---
        quizSection.style.display = 'block';
        message.textContent = "クイズが出題されました！回答してください。";

        // ボタンを有効化し、前回の回答色をクリアしてからブロッカーを隠す
        buttons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('answered');
            btn.classList.remove('correct-answer');
        });
        quizSection.classList.remove('judged');
        if (blocker) blocker.style.display = 'none';
        
    } else {
        // --- クイズ終了時 (または開始前) ---
        
        // 判定結果が表示中の場合 (currentQuizが残っている場合) は、非表示にしない
        if (!currentQuiz) {
             quizSection.style.display = 'none'; // クイズが完全に終わっていればUIを非表示
        } else {
             // 判定結果が表示中の間は、回答UIを隠し、結果確認を促すメッセージなどを残すことも可能
             // 現状は、currentQuizが残っていると親機で結果が表示されている状態なので、ここでは何もしません
        }
        
        message.textContent = "";

        // 判定が終わったら、正解のボタンを強調し、自分の回答が合っていたかを知らせる
        if (data.judgedAnswer && currentQuiz) {
            showJudgedResult(data.judgedAnswer, quizSection, message, buttons);
        }
    }
}

// 子機: 正解のボタン(✊✌️✋)を強調して表示する
function showJudgedResult(correctMark, quizSection, message, buttons) {
    const handNames = ['ぐー', 'ちょき', 'ぱー'];
    const handMarks = ['✊', '✌️', '✋'];
    const correctIndex = handNames.indexOf(correctMark);
    if (correctIndex < 0) return;
    const list = Array.from(buttons);
    list.forEach((btn, i) => btn.classList.toggle('correct-answer', i === correctIndex));
    quizSection.classList.add('judged');
    const myIndex = list.findIndex(btn => btn.classList.contains('answered'));
    const label = `${handMarks[correctIndex]} ${correctMark}`;
    if (myIndex === correctIndex) message.textContent = `🎉 正解です！（${label}）`;
    else if (myIndex >= 0) message.textContent = `残念… 正解は ${label} でした`;
    else message.textContent = `正解は ${label} でした`;
}

// =================================================================
// 5. 子機機能: カード生成と手動マーク (簡略化)
// =================================================================

function create3x3BingoCard() {
    let tempPrefectures = [...targetPrefectures];
    let selected = [];
    for (let i = 0; i < 9; i++) {
      if (tempPrefectures.length === 0) break;
      const randomIndex = Math.floor(Math.random() * tempPrefectures.length);
      selected.push(tempPrefectures.splice(randomIndex, 1)[0]);
    }
    return selected;
}

function drawBingoCard3x3(elements) {
    const container = document.getElementById('card-container');
    if(!container) return;
    container.innerHTML = '';
    const table = document.createElement('table');
    table.classList.add('bingo-card-3x3'); 
    let index = 0;

    for (let row = 0; row < 3; row++) {
        const tr = document.createElement('tr');
        for (let col = 0; col < 3; col++) {
            const td = document.createElement('td');
            td.textContent = elements[index];
            td.classList.add('bingo-cell');

            td.addEventListener('click', function() {
                manualMarkCell(td);
            });
            
            tr.appendChild(td);
            index++;
        }
        table.appendChild(tr);
    }
    container.appendChild(table);
}

// カードの割り当ては端末ごとにlocalStorageへ保存し、ニックネーム設定やページ再読み込みをまたいで保持する
function generateNewCard() {
    let bingoCardElements = loadSavedCard();
    if (!bingoCardElements) {
        bingoCardElements = create3x3BingoCard();
        localStorage.setItem('bingoCard', JSON.stringify(bingoCardElements));
    }
    drawBingoCard3x3(bingoCardElements);
    restoreMarkedCells();
    markCardAutomatically(currentDrawnPrefectures);
}

function loadSavedCard() {
    try {
        const saved = JSON.parse(localStorage.getItem('bingoCard'));
        if (Array.isArray(saved) && saved.length === 9) return saved;
    } catch (e) {
        // 保存データが壊れている場合は無視して新しいカードを作る
    }
    return null;
}

function restoreMarkedCells() {
    let marked = [];
    try {
        marked = JSON.parse(localStorage.getItem('bingoMarked')) || [];
    } catch (e) {
        marked = [];
    }
    document.querySelectorAll('.bingo-cell').forEach((cell, i) => {
        if (marked[i]) cell.classList.add('marked');
    });
}

function saveMarkedCells() {
    const marked = Array.from(document.querySelectorAll('.bingo-cell')).map(cell => cell.classList.contains('marked'));
    localStorage.setItem('bingoMarked', JSON.stringify(marked));
}

// ゲーム全体がリセットされたときに、保存済みのカード・マーク状態を消して新しいカードを作る
function resetSavedCard() {
    localStorage.removeItem('bingoCard');
    localStorage.removeItem('bingoMarked');
    localStorage.removeItem('bingoAlerted');
}

function markCardAutomatically(drawn) {
    checkBingoAuto();
}

function manualMarkCell(cell) {
    const prefecture = cell.textContent;
    if (cell.classList.contains('marked')) return;

    if (currentDrawnPrefectures.includes(prefecture)) {
        cell.classList.add('marked');
        saveMarkedCells();
        checkBingoAuto();
    } else {
        alert(`${prefecture}はまだ抽選されていません。`);
    }
}

function checkBingoAuto() {
    const table = document.querySelector('.bingo-card-3x3');
    if (!table) return;

    const cells = table.querySelectorAll('.bingo-cell');
    const marks = Array.from(cells).map(cell => cell.classList.contains('marked'));

    const winningPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
    ];
    
    let bingoCount = 0;
    let reachCount = 0;
    
    for (const pattern of winningPatterns) {
        let markedInPattern = 0;
        for (const index of pattern) {
            if (marks[index]) markedInPattern++;
        }
        if (markedInPattern === 3) { bingoCount++; } 
        else if (markedInPattern === 2) { reachCount++; }
    }

    const bingoStatusElement = document.getElementById('bingo-status');
    if(bingoStatusElement) bingoStatusElement.textContent = `リーチ：${reachCount} / ビンゴ：${bingoCount}`;

    if (bingoCount > 0 && !table.dataset.bingoAnnounced) {
        table.dataset.bingoAnnounced = true;
        recordBingoWinner(bingoCount);
        // localStorageでも達成済みを記録し、再読み込みのたびに通知が繰り返されないようにする
        if (localStorage.getItem('bingoAlerted') !== 'true') {
            alert(`🎉 ビンゴ達成！合計 ${bingoCount} ラインです！`);
            localStorage.setItem('bingoAlerted', 'true');
        }
    }

    // 9マスすべてが空いたら、全空き順位用に記録する
    if (marks.length === 9 && marks.every(Boolean) && !table.dataset.fullCardAnnounced) {
        table.dataset.fullCardAnnounced = true;
        recordFullCardWinner();
    }
}

// 9マス全空き順位用に、初回の全空きのみFirestoreに記録する（既に記録済みなら上書きしない）
function recordFullCardWinner() {
    const winnerRef = db.collection('fullCardWinners').doc(userId);
    winnerRef.get().then(doc => {
        if (doc.exists) return;
        winnerRef.set({
            userId: userId,
            achievedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    }).catch(error => {
        console.error("9マス全空きの記録に失敗しました:", error);
    });
}

// 達成順ランキング用に、初回ビンゴのみFirestoreに記録する（既に記録済みなら上書きしない）
function recordBingoWinner(bingoCount) {
    const winnerRef = db.collection('bingoWinners').doc(userId);
    winnerRef.get().then(doc => {
        if (doc.exists) return;
        winnerRef.set({
            userId: userId,
            bingoCount: bingoCount,
            achievedAt: firebase.firestore.FieldValue.serverTimestamp()
        });
    }).catch(error => {
        console.error("ビンゴ記録の書き込みに失敗しました:", error);
    });
}

// =================================================================
// 6. 親機・クイズコントロール
// =================================================================

function resetQuizState() {
    currentQuiz = null; 

    // 1. 親機UIリセット 
    document.getElementById('quiz-area').style.display = 'none';
    showCurrentDraw(currentDrawnPrefectures[currentDrawnPrefectures.length - 1] || '---');

    // 抽選・クイズボタンの有効化
    document.getElementById('quiz-trigger-button').disabled = false;
    document.getElementById('draw-next-button').disabled = false; 
    
    document.getElementById('quiz-control-section').style.display = 'block';
    document.getElementById('bonus-section').style.display = 'none';
    clearBonusInput();
    const judgeBtn = document.querySelector('#quiz-control-section button');
    if (judgeBtn) judgeBtn.disabled = false;

  // ★★★ 修正箇所: 結果表示エリアのテキストをクリア ★★★
    document.getElementById('quiz-result').textContent = ""; // 判定結果メッセージをクリア
    const correctAnswerEl = document.getElementById('quiz-correct-answer');
    if (correctAnswerEl) { correctAnswerEl.textContent = ""; correctAnswerEl.style.display = 'none'; }
    document.getElementById('first-answer-display').textContent = ""; // 回答者IDの情報をクリア
    // ★★★ 修正箇所終わり ★★★

    const playerQuizSection = document.getElementById('player-quiz-answer-section');
    if(playerQuizSection) {
        // 子機のボタンのスタイルとクリックブロッカーをリセット
        playerQuizSection.querySelectorAll('button').forEach(btn => {
            btn.classList.remove('answered');
            btn.classList.remove('correct-answer');
            btn.disabled = false;
        });
        playerQuizSection.classList.remove('judged');
        document.getElementById('player-quiz-message').textContent = "";
        
        const blocker = document.getElementById('click-blocker');
        if (blocker) {
            blocker.style.display = 'none';
        }
    }

    // Firebaseの状態をリセット
    gameRef.set({
        isQuizActive: false,
        currentQuizData: null,
        judgedAnswer: null,
        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
}

function drawNext() {
    if (currentQuiz) {
        alert("クイズ中です。先にクイズを完了してください。");
        return;
    }
    if (currentDrawnPrefectures.length >= targetPrefectures.length) {
        alert("すべての自治体が出ました。");
        return;
    }

    const availablePrefectures = targetPrefectures.filter(p => !currentDrawnPrefectures.includes(p));
    const randomIndex = Math.floor(Math.random() * availablePrefectures.length);
    const resultPrefecture = availablePrefectures[randomIndex];

    runRouletteAnimation(availablePrefectures, resultPrefecture, () => {
        gameRef.set({
            drawnPrefectures: firebase.firestore.FieldValue.arrayUnion(resultPrefecture),
            isQuizActive: false,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true })
        .then(() => {
            console.log(`Successfully drew: ${resultPrefecture}`);
        })
        .catch((error) => {
            console.error("Firebase update failed:", error);
        });
    });
}

// ルーレット風の抽選演出。poolからランダムな名前を高速表示し、最後にfinalResultで止めてonCompleteを呼ぶ
function runRouletteAnimation(pool, finalResult, onComplete) {
    const el = document.getElementById('current-draw');
    const drawBtn = document.getElementById('draw-next-button');
    const quizBtn = document.getElementById('quiz-trigger-button');

    if (!el) { onComplete(); return; }

    if (drawBtn) drawBtn.disabled = true;
    if (quizBtn) quizBtn.disabled = true;
    el.classList.add('rolling');

    const totalDuration = 1500; // 演出の合計時間(ms)
    const startTime = performance.now();

    function tick(now) {
        const elapsed = now - startTime;
        if (elapsed >= totalDuration) {
            showCurrentDraw(finalResult);
            el.classList.remove('rolling');
            if (drawBtn) drawBtn.disabled = false;
            if (quizBtn) quizBtn.disabled = false;
            onComplete();
            return;
        }
        el.textContent = pool[Math.floor(Math.random() * pool.length)];
        // 終盤にかけて表示の切り替えを遅くして「止まる」感を出す
        const stepMs = elapsed > totalDuration * 0.7 ? 180 : 70;
        setTimeout(() => requestAnimationFrame(tick), stepMs);
    }
    requestAnimationFrame(tick);
}

function triggerQuiz() {
    // 1. 進行中のクイズがある場合（リセットと再実行）
    if (currentQuiz) {
        // Firebaseにリセットを書き込み、その完了を待つ (非同期)

        gameRef.set({
            isQuizActive: false,
            lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true })
        .then(() => {
            // UIとローカル変数をリセット
            resetQuizState(); 
            
            // リセット完了後、自動で次の出題ロジックに進む
            triggerQuiz(); 
        });
        
        return; // リセット処理中はここで終了
    }

    // --- ここから通常のクイズ出題ロジック (currentQuiz == null の場合のみ実行) ---
    
    if (quizIndex >= quizList.length) { 
        alert("すべてのクイズが出ました！"); 
        return; 
    }
    
    currentQuiz = quizList[quizIndex]; 

  // ★★★ 修正箇所: 前回の結果をクリアする処理を追加 ★★★
    document.getElementById('quiz-result').textContent = ""; // 判定結果メッセージ
    document.getElementById('first-answer-display').textContent = ""; // 最速回答IDなど
    // ★★★ 修正箇所終わり ★★★

  // UIの更新
    document.getElementById('quiz-area').style.display = 'block';
    document.getElementById('quiz-question').textContent = currentQuiz.question;

  // ★★★ 修正箇所: 選択肢を動的に表示 ★★★
    const choices = currentQuiz.choices || ["ぐー", "ちょき", "ぱー"]; // 選択肢リスト
    const marks = ["✊", "✌️", "✋"]; // 固定マーク

    const choiceHTML = choices.map((text, index) => {
        // マークとテキストを結合
        const mark = marks[index] || '';
        return `<span style="font-size: 1.5em; font-weight: bold; color: black;">${mark} ${text}</span>`;
    }).join(' &nbsp; '); // 各選択肢をスペースで区切る
    
    const hintElement = document.getElementById('quiz-hint');
    if (hintElement) {
        hintElement.innerHTML = choiceHTML;
    }
    // ★★★ 修正箇所終わり ★★★
    
    document.getElementById('quiz-trigger-button').disabled = true;
    document.getElementById('draw-next-button').disabled = true;

    // Firebaseへの書き込み
    gameRef.set({
        isQuizActive: true,
        currentQuizData: currentQuiz,
        nextQuizIndex: quizIndex + 1,
        judgedAnswer: null,
        fastestAnswer: [], 
        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    quizIndex++;
}

// 子機: 回答を送信する関数 
function submitQuizAnswer(mark, event) { 
    if (!currentQuiz) return;
    
    const buttons = document.getElementById('player-quiz-answer-section').querySelectorAll('button');

    // 1. イベントの伝播を停止（最優先）
    if (event && event.preventDefault) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    // 2. 全ボタンの色をリセットしてから、押されたボタンに色を付ける
    buttons.forEach(btn => {
        btn.classList.remove('answered');
    });
    const clickedButton = event.currentTarget; 
    if (clickedButton) {
        clickedButton.classList.add('answered'); 
    }
    
    // 3. 物理的なクリック遮断と他のボタンの無効化
    document.getElementById('click-blocker').style.display = 'block'; 
    buttons.forEach(btn => btn.disabled = true); 

    // 4. メッセージ表示
    document.getElementById('player-quiz-message').textContent = `✅ あなたの回答: 「${mark}」を送信しました！`;

    // 5. Firebaseへの書き込みを「上書き保存」に変更 
    db.collection('quizAnswers').doc(userId).set({
        answer: mark,
        timestamp: firebase.firestore.FieldValue.serverTimestamp() 
    })
    .then(() => {
        console.log(`Answer submitted by ${userId}`);
    })
    .catch((error) => {
        console.error("Answer submission failed:", error);
    });
}

// 親機: 回答受付を終了し、判定する関数
function endQuizReceptionAndJudge() {
// 処理開始時に currentQuiz を隔離する (クイズデータが失われるのを防ぐ)
    const quizDataSnapshot = currentQuiz; 

    // 処理開始時に currentQuiz が設定されていない場合は中断 (隔離されたデータで再チェック)
    if (!quizDataSnapshot) { 
        document.getElementById('quiz-result').textContent = "⚠️ 判定を実行できませんでした。クイズが出題されていません。";
        resetQuizState();
        return;
    }
    
    // 判定の連打を防ぐ(ボタンを押せなくし、実行中の再実行は無視する)
    if (isJudging) return;
    isJudging = true;
    const judgeButton = document.querySelector('#quiz-control-section button');
    if (judgeButton) judgeButton.disabled = true;

    // 1. 回答受付を終了 (isQuizActive を true → false にできた1回だけ、判定に進む)
    //    別の画面ですでに判定済みの場合は、正解数を二重に加算しないよう何もしない
    db.runTransaction(tx => tx.get(gameRef).then(doc => {
        if (!doc.exists || doc.data().isQuizActive !== true) return false;
        tx.set(gameRef, { isQuizActive: false, judgedAnswer: quizDataSnapshot.answer }, { merge: true });
        return true;
    })).then(started => {
        if (!started) {
            document.getElementById('quiz-result').textContent = "すでに判定済みです。";
            return null;
        }

    // 2. 回答を新コレクションから読み込む
    return db.collection('quizAnswers').get().then(snapshot => {
        const allAnswers = [];

        snapshot.forEach(doc => {
            const data = doc.data();
            allAnswers.push({
                userId: doc.id, 
                answer: data.answer,
                timestamp: data.timestamp
            });
        });
        
        // --- 判定ロジックの開始 ---
        const resultElement = document.getElementById('quiz-result');
        const correctAnswers = []; 
        const correctMark = quizDataSnapshot.answer; // 隔離されたデータを使用

        // 判定のあとに、正解を親機の画面に出す
        const handNames = ['ぐー', 'ちょき', 'ぱー'];
        const handMarks = ['✊', '✌️', '✋'];
        const correctIndex = handNames.indexOf(correctMark);
        const correctChoice = (quizDataSnapshot.choices || [])[correctIndex] || '';
        const correctAnswerEl = document.getElementById('quiz-correct-answer');
        if (correctAnswerEl) {
            correctAnswerEl.textContent = `正解: ${handMarks[correctIndex] || ''} ${correctMark}　${correctChoice}`;
            correctAnswerEl.style.display = 'block';
        }

        allAnswers.forEach(answer => {
            if (answer.answer === correctMark) { 
                correctAnswers.push(answer);
            }
        });
        
        document.getElementById('first-answer-display').textContent = `回答総数: ${allAnswers.length}件。正解者数: ${correctAnswers.length}人。`;

        // 正解者全員の累計正解数をランキング用に加算
        const statsPromises = correctAnswers.map(answer =>
            db.collection('quizStats').doc(answer.userId).set({
                userId: answer.userId,
                correctCount: firebase.firestore.FieldValue.increment(1)
            }, { merge: true }).catch(error => {
                console.error("クイズ正解数の記録に失敗しました:", error);
            })
        );

        // 3. 抽選ロジックと結果表示
        let lotteryPromise = Promise.resolve();
        if (correctAnswers.length > 0) {
            // 9マスがすべて空いた人は、マスを開けても意味がないので抽選対象から外す(全員が全空きなら全正解者から抽選)
            lotteryPromise = db.collection('fullCardWinners').get().then(winnersSnapshot => {
                const fullCardUserIds = new Set();
                winnersSnapshot.forEach(doc => fullCardUserIds.add(doc.id));
                const notYetFull = correctAnswers.filter(a => !fullCardUserIds.has(a.userId));
                const pool = notYetFull.length > 0 ? notYetFull : correctAnswers;
                return { pool, excluded: correctAnswers.length - notYetFull.length, allFull: notYetFull.length === 0 };
            }).catch(error => {
                // 全空き者の一覧が取れなくても進行は止めない(全正解者から抽選)
                console.error("9マス全空きの記録の取得に失敗しました:", error);
                return { pool: correctAnswers, excluded: 0, allFull: false };
            }).then(({ pool, excluded, allFull }) => {
                const winner = pool[Math.floor(Math.random() * pool.length)];

                let note = '';
                if (allFull) note = '（正解者は全員9マス全空きのため、全員から抽選）';
                else if (excluded > 0) note = `（9マス全空きの${excluded}人を除いて抽選）`;
                resultElement.textContent = `🎉 当選者ID: ${winner.userId}！ボーナス権利獲得！🎉${note}`;
                resultElement.style.color = 'green';

                // 全自治体が出ていて、開けられるマスがないときは、ボーナスを飛ばして通常の画面に戻る
                if (targetPrefectures.length > 0 && currentDrawnPrefectures.length >= targetPrefectures.length) {
                    resultElement.textContent = `🎉 当選者ID: ${winner.userId}！（全自治体が出ているため、ボーナスはありません）`;
                    document.getElementById('quiz-control-section').style.display = 'none';
                    setTimeout(() => { resetQuizState(); }, 5000);
                    return;
                }

                document.getElementById('quiz-control-section').style.display = 'none';
                clearBonusInput();
                document.getElementById('bonus-section').style.display = 'block';
                document.getElementById('bonus-prefecture-input').focus();
            });
        } else {
            resultElement.textContent = `❌ 正解者はいませんでした... (正解: ${correctMark})`;
            resultElement.style.color = 'red';
          // ローカルとFirebaseの状態を完全に初期化し、抽選に進めるようにする
          // ★★★ 最終対策: 5秒間待ってからリセットを実行 ★★★
            currentQuiz = null; // ローカル変数を先にクリア
            // UI要素を固定し、5秒後にリセット関数を呼び出す
            setTimeout(() => {
                resetQuizState();
                document.getElementById('quiz-trigger-button').disabled = false;
                document.getElementById('draw-next-button').disabled = false;
            }, 5000); // 5秒間結果を画面に固定
        }
        
        // 4. クイズ終了後の回答ドキュメントの削除 (重要)
        const deletePromises = allAnswers.map(ans => db.collection('quizAnswers').doc(ans.userId).delete());
        
        // 正解数の加算が終わったら、最終結果の表示中は、景品当選者などを最新の内容に更新する
        return Promise.all([lotteryPromise, ...statsPromises, ...deletePromises]).then(() => {
            if (autoResultsShown) showFinalResults();
        });
    });
    })
    .catch(error => {
        console.error("Quiz submission/judgment failed:", error);
        document.getElementById('quiz-result').textContent = "判定エラーが発生しました。コンソールを確認してください。";
    })
    .then(() => { isJudging = false; });
}

// 当選者が開けるマスの入力欄を空にする(前回の入力やエラーメッセージを残さない)
function clearBonusInput() {
    const bonusPrefectureInput = document.getElementById('bonus-prefecture-input');
    const bonusMessage = document.getElementById('bonus-message');
    if (bonusPrefectureInput) bonusPrefectureInput.value = '';
    if (bonusMessage) bonusMessage.textContent = '';
}

function applyBonusDraw() {
    const bonusPrefectureInput = document.getElementById('bonus-prefecture-input');
    const bonusPrefecture = bonusPrefectureInput.value.trim();
    const bonusMessage = document.getElementById('bonus-message');

    if (!targetPrefectures.includes(bonusPrefecture)) {
        bonusMessage.textContent = "無効な自治体名です。";
        return;
    }
    if (currentDrawnPrefectures.includes(bonusPrefecture)) {
        bonusMessage.textContent = `${bonusPrefecture} はすでに抽選済みです。`;
        return;
    }

    gameRef.set({
    drawnPrefectures: firebase.firestore.FieldValue.arrayUnion(bonusPrefecture),
    isQuizActive: false,
    currentQuizData: null,
    judgedAnswer: null,
    lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
}, { merge: true }) 
    .then(() => {
        alert(`🎉 ボーナス抽選成功！「${bonusPrefecture}」がオープンしました。`);
        
        currentQuiz = null; // ローカル変数をリセット
        resetQuizState(); 
    })
    .catch((error) => {
        console.error("ボーナス抽選のFirestore書き込みエラー:", error);
        bonusMessage.textContent = "データの書き込みに失敗しました。";
    });
}

function resetGame() {
    if (!confirm("警告：抽選履歴・クイズの回答履歴・ビンゴ順位・9マス全空き順位・クイズ正解数ランキングがすべて消去されます。本当にリセットしますか？")) {
        return;
    }

    Promise.all([
        gameRef.set({
            drawnPrefectures: [],
            isQuizActive: false,
            currentQuizData: null,
            judgedAnswer: null,
            nextQuizIndex: 0,
            fastestAnswer: [],
        }, { merge: true }),
        deleteAllDocs('bingoWinners'),
        deleteAllDocs('fullCardWinners'),
        deleteAllDocs('quizStats'),
        deleteAllDocs('quizAnswers')
    ])
    .then(() => {
        currentQuiz = null;
        quizIndex = 0;
        alert("ゲームをリセットしました。");
        window.location.reload();
    })
    .catch(error => {
        console.error("ゲームリセット失敗:", error);
        alert("リセット中にエラーが発生しました。コンソールを確認してください。");
    });
}

function deleteAllDocs(collectionName) {
    return db.collection(collectionName).get().then(snapshot =>
        Promise.all(snapshot.docs.map(doc => doc.ref.delete()))
    );
}

// =================================================================
// 7. デバッグ用（F12コンソールから実行）
// =================================================================

// F12 → debugForceDraw('〇〇市') で指定した自治体を強制的に抽選結果に追加する
window.debugForceDraw = function (prefectureName) {
    if (!targetPrefectures.includes(prefectureName)) {
        console.error(`[DEBUG] 「${prefectureName}」は自治体リストにありません。`);
        return;
    }
    if (currentDrawnPrefectures.includes(prefectureName)) {
        console.error(`[DEBUG] 「${prefectureName}」はすでに抽選済みです。`);
        return;
    }
    gameRef.set({
        drawnPrefectures: firebase.firestore.FieldValue.arrayUnion(prefectureName),
        isQuizActive: false,
        lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true })
    .then(() => {
        console.log(`[DEBUG] 「${prefectureName}」を強制的に抽選結果に追加しました。`);
    })
    .catch(error => {
        console.error("[DEBUG] 強制抽選に失敗しました:", error);
    });
};

// F12 → ResetGame() で「🔄 ゲームをリセット」ボタンと同じ処理を実行する
window.ResetGame = resetGame;

// F12 → DemoResults() で、ダミーデータの最終結果を画面に表示する(説明用)
window.DemoResults = showDemoResults;

// 親機: ビンゴ達成順位・9マス全空き順位・クイズ正解数ランキングを取得して表示する
// 景品の対象人数(上位N名)
const BINGO_PRIZE_COUNT = 3;
const FULL_CARD_PRIZE_COUNT = 1;
const QUIZ_PRIZE_COUNT = 2;

// 順位つきでリストを描画する。同順位(同点)はN位より下でも、N位と同じ順位なら全員表示する
function renderRanking(listEl, rows, limit, emptyText, labelOf) {
    if (rows.length === 0) {
        listEl.innerHTML = `<li>${emptyText}</li>`;
        return;
    }
    listEl.innerHTML = '';
    let rank = 0;
    rows.forEach((row, i) => {
        if (i === 0 || row.score !== rows[i - 1].score) rank = i + 1;
        if (rank > limit) return;
        const li = document.createElement('li');
        li.value = rank;
        li.textContent = labelOf(row);
        listEl.appendChild(li);
    });
}

// 景品当選者を決める。1人1つまで。難しい賞から順に確定し、すでに当選した人は飛ばして繰り下げる
// 賞の順番: 9マス全空き → ビンゴ達成 → クイズ正解数
// rows は成績の良い順。ties が true の賞は、境目で同点の人が出たら「同点」として別枠で返す
function pickPrizeWinners(rows, count, taken, ties) {
    const candidates = rows.filter(r => !taken.has(r.userId));
    const skipped = rows.slice(0, rows.indexOf(candidates[count - 1]) + 1 || rows.length)
        .filter(r => taken.has(r.userId)).map(r => r.userId);
    if (candidates.length <= count) return { winners: candidates, tied: [], skipped };
    if (!ties) return { winners: candidates.slice(0, count), tied: [], skipped };
    const cutoff = candidates[count - 1].score;
    const above = candidates.filter(r => r.score > cutoff);
    const atCutoff = candidates.filter(r => r.score === cutoff);
    if (above.length + atCutoff.length === count) return { winners: candidates.slice(0, count), tied: [], skipped };
    return { winners: above, tied: atCutoff, tiedSlots: count - above.length, skipped };
}

function renderPrizeWinners(box, bingoRows, fullCardRows, quizRows) {
    const taken = new Set();
    const prizes = [
        { title: '🌟 9マス全空き賞', rows: fullCardRows, count: FULL_CARD_PRIZE_COUNT, ties: false, label: r => r.userId },
        { title: '🎊 ビンゴ達成賞', rows: bingoRows, count: BINGO_PRIZE_COUNT, ties: false, label: r => r.userId },
        { title: '🧠 クイズ正解数賞', rows: quizRows, count: QUIZ_PRIZE_COUNT, ties: true, label: r => `${r.userId}（${r.score}問正解）` }
    ];
    box.innerHTML = '';
    prizes.forEach(prize => {
        const result = pickPrizeWinners(prize.rows, prize.count, taken, prize.ties);
        result.winners.forEach(r => taken.add(r.userId));

        const h = document.createElement('h4');
        h.textContent = `${prize.title}（${prize.count}名）`;
        box.appendChild(h);

        const ol = document.createElement('ol');
        if (result.winners.length === 0 && result.tied.length === 0) {
            ol.innerHTML = '<li>該当者なし（対象者がいない、または全員が他の賞で当選済み）</li>';
        }
        result.winners.forEach(r => {
            const li = document.createElement('li');
            li.textContent = prize.label(r);
            ol.appendChild(li);
        });
        box.appendChild(ol);

        if (result.tied.length > 0) {
            const p = document.createElement('p');
            p.className = 'prize-note';
            p.textContent = `⚠️ 同点のため、次の${result.tied.length}人から${result.tiedSlots}名をじゃんけん等で決めてください：` +
                result.tied.map(prize.label).join('、');
            box.appendChild(p);
        }
        if (result.skipped.length > 0) {
            const p = document.createElement('p');
            p.className = 'prize-note';
            p.textContent = `※他の賞で当選済みのため繰り下げ：${result.skipped.join('、')}`;
            box.appendChild(p);
        }
    });
}

// 取得済みの成績から、3つのランキングと景品当選者を画面に描画する
function renderFinalResults(bingoRows, fullCardRows, quizRows) {
    const box = document.getElementById('final-results-box');
    box.style.display = 'block';
    renderRanking(document.getElementById('bingo-ranking-list'), bingoRows, BINGO_PRIZE_COUNT,
        'まだビンゴ達成者がいません。', row => row.userId);
    renderRanking(document.getElementById('full-card-ranking-list'), fullCardRows, FULL_CARD_PRIZE_COUNT,
        'まだ9マス全空きの人がいません。', row => row.userId);
    renderRanking(document.getElementById('quiz-ranking-list'), quizRows, QUIZ_PRIZE_COUNT,
        'まだ正解者がいません。', row => `${row.userId}（${row.score}問正解）`);
    renderPrizeWinners(document.getElementById('prize-winners'), bingoRows, fullCardRows, quizRows);
}

// 説明用: ダミーの成績で最終結果の画面を表示する(Firestoreには何も書き込まない)
function showDemoResults() {
    const names = ['佐藤', '田中', '鈴木', '高橋', '伊藤', '渡辺', '山本', '中村', '小林', '加藤',
        '吉田', '山田', '佐々木', '松本', '井上', '木村', '林', '斎藤', '清水', '山口'];
    const byOrder = ids => ids.map((userId, i) => ({ userId, score: i }));
    const quizScores = { 田中: 8, 佐藤: 7, 山本: 7, 伊藤: 6, 小林: 6, 山田: 6, 松本: 5, 井上: 5, 木村: 5, 林: 5, 斎藤: 4, 清水: 4, 山口: 3 };
    const quizRows = Object.keys(quizScores).map(userId => ({ userId, score: quizScores[userId] }));
    renderFinalResults(byOrder(names), byOrder(['田中', '鈴木', '林']), quizRows);
    document.getElementById('final-results-box').scrollIntoView();
}

function showFinalResults() {
    const box = document.getElementById('final-results-box');
    const bingoList = document.getElementById('bingo-ranking-list');
    const fullCardList = document.getElementById('full-card-ranking-list');
    const quizRankingList = document.getElementById('quiz-ranking-list');
    const prizeBox = document.getElementById('prize-winners');
    if (!box || !bingoList || !fullCardList || !quizRankingList || !prizeBox) return;

    box.style.display = 'block';
    [bingoList, fullCardList, quizRankingList].forEach(el => { el.innerHTML = '<li>読み込み中...</li>'; });
    prizeBox.textContent = '読み込み中...';

    // 達成順(早い順)。順位は並び順そのまま
    const loadByTime = collectionName =>
        db.collection(collectionName).orderBy('achievedAt', 'asc').get()
            .then(snapshot => snapshot.docs.map((doc, i) => ({ userId: doc.data().userId, score: i })));
    const loadQuiz = () =>
        db.collection('quizStats').orderBy('correctCount', 'desc').get()
            .then(snapshot => snapshot.docs.map(doc => ({ userId: doc.data().userId, score: doc.data().correctCount })));

    Promise.all([loadByTime('bingoWinners'), loadByTime('fullCardWinners'), loadQuiz()])
        .then(([bingoRows, fullCardRows, quizRows]) => {
            renderFinalResults(bingoRows, fullCardRows, quizRows);
        })
        .catch(error => {
            console.error("最終結果の取得に失敗しました:", error);
            [bingoList, fullCardList, quizRankingList].forEach(el => { el.innerHTML = '<li>取得に失敗しました。</li>'; });
            prizeBox.textContent = '取得に失敗しました。';
        });
}


















