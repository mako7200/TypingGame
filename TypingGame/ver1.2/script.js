

// HTML要素の取得
const japaneseDisplay      = document.getElementById('japanese-display');
const kanaDisplay          = document.getElementById('kana-display');
const scoreDisplay         = document.getElementById('scoreDisplay');
const typedCountDisplay    = document.getElementById('typedCount');
const gaugeDisplay         = document.getElementById('gaugeDisplay');
const startMessage         = document.getElementById('start-message');
const container            = document.querySelector('.container');
const catImage             = document.getElementById('cat-image');

const CAT_DEFAULT_IMAGE = 'img/cat_default.png';
const CAT_MISTYPE_IMAGE = 'img/cat_mistype.png';
const CAT_YAWN_IMAGE    = 'img/cat_yawn.png';


// かなとローマ字の対応表
const romaMap = {
	// ひらがな基本
	'あ':['a'], 'い':['i'], 'う':['u','wu'], 'え':['e'], 'お':['o'],
	'か':['ka','ca'], 'き':['ki'], 'く':['ku','cu'], 'け':['ke'], 'こ':['ko','co'],
	'さ':['sa'], 'し':['si','shi','ci'], 'す':['su'], 'せ':['se','ce'], 'そ':['so'],
	'た':['ta'], 'ち':['ti','chi','cy'], 'つ':['tu','tsu'], 'て':['te'], 'と':['to'],
	'な':['na'], 'に':['ni'], 'ぬ':['nu'], 'ね':['ne'], 'の':['no'],
	'は':['ha'], 'ひ':['hi'], 'ふ':['hu','fu'], 'へ':['he'], 'ほ':['ho'],
	'ま':['ma'], 'み':['mi'], 'む':['mu'], 'め':['me'], 'も':['mo'],
	'や':['ya'], 'ゆ':['yu'], 'よ':['yo'],
	'ら':['ra'], 'り':['ri'], 'る':['ru'], 'れ':['re'], 'ろ':['ro'],
	'わ':['wa'], 'を':['wo'], 'ん':['nn'],

	// 濁音
	'が':['ga'], 'ぎ':['gi'], 'ぐ':['gu'], 'げ':['ge'], 'ご':['go'],
	'ざ':['za'], 'じ':['ji','zi'], 'ず':['zu','du'], 'ぜ':['ze'], 'ぞ':['zo'],
	'だ':['da'], 'ぢ':['di','ji'], 'づ':['du','zu'], 'で':['de'], 'ど':['do'],
	'ば':['ba'], 'び':['bi'], 'ぶ':['bu'], 'べ':['be'], 'ぼ':['bo'],
	'ぱ':['pa'], 'ぴ':['pi'], 'ぷ':['pu'], 'ぺ':['pe'], 'ぽ':['po'],

	// 拗音
	'きゃ':['kya'], 'きゅ':['kyu'], 'きょ':['kyo'],
	'しゃ':['sya','sha'], 'しゅ':['syu','shu'], 'しょ':['syo','sho'], 'しぇ':['she'],
	'ちゃ':['tya','cha'], 'ちゅ':['tyu','chu'],	'ちぇ':['tye','che'], 'ちょ':['tyo','cho'],
	'にゃ':['nya'], 'にゅ':['nyu'], 'にょ':['nyo'],
	'ひゃ':['hya'], 'ひゅ':['hyu'], 'ひょ':['hyo'],
	'みゃ':['mya'], 'みゅ':['myu'], 'みょ':['myo'],
	'りゃ':['rya'], 'りゅ':['ryu'], 'りょ':['ryo'],
	'ぎゃ':['gya'], 'ぎゅ':['gyu'], 'ぎょ':['gyo'],
	'じゃ':['ja','jya','zya'], 'じゅ':['ju','jyu','zyu'], 'じょ':['jo','jyo','zyo'], 'じぇ':['je','jye','zye'],
	'ぢゃ':['dya'], 'ぢゅ':['dyu'], 'ぢょ':['dyo'],
	'でゃ':['dha'], 'でぃ':['dhi'], 'でゅ':['dhu'], 'でぇ':['dhe'],'でょ':['dho'],
	'びゃ':['bya'], 'びゅ':['byu'], 'びょ':['byo'],
	'ぴゃ':['pya'], 'ぴゅ':['pyu'], 'ぴょ':['pyo'],

	// 外来語・特殊音
	'ふぁ':['fa'], 'ふぃ':['fi'], 'ふぇ':['fe'], 'ふぉ':['fo'], 'ふゅ':['fyu'],
	'てぃ':['ti'], 'てゅ':['thu'], 'てぇ':['the'],
	'うぃ':['wi'], 'うぇ':['we'], 'うぉ':['wo'],
	'ヴァ':['va'], 'ヴィ':['vi'], 'ヴ':['vu'], 'ヴェ':['ve'], 'ヴォ':['vo'],
	'トゥ':['tu'], 'ドゥ':['du'],

	// 小文字（x/l 系）
	'ぁ':['xa','la'], 'ぃ':['xi','li'], 'ぅ':['xu','lu'], 'ぇ':['xe','le'], 'ぉ':['xo','lo'],
	'ゃ':['xya','lya'], 'ゅ':['xyu','lyu'], 'ょ':['xyo','lyo'],

	// 記号
	'、':[','], '。':['.'], 'ー':['-'], '「':['['], '」':[']'], '！':['!'], '？':['?'], '・':['･'],
	'（':['（','('],'）':['）',')'],
	//数字
	'0':['0'], '1':['1'], '2':['2'], '3':['3'], '4':['4'],
	'5':['5'], '6':['6'], '7':['7'], '8':['8'], '9':['9'],

	// アルファベット対応
	'えす':['S','s'], 'ゆー':['U','u'], 'ぶい':['V','v']
};



// タイピングする文章のリスト
const sentences = [
	{
		jp: '自動車税は、\n車の所有者に毎年課される地方税で、排気量や用途によって金額が異なる。\n軽自動車は低額で、排気量の大きな車ほど高額に設定される。',
		kana: 'じどうしゃぜいは、くるまのしょゆうしゃにまいとしかされるちほうぜいで、はいきりょうやようとによってきんがくがことなる。けいじどうしゃはていがくで、はいきりょうのおおきなくるまほどこうがくにせっていされる。',
	},
	{
		jp: '自動車重量税は、\n車検時に支払う税金で、車両重量に応じて計算される。\n軽量で燃費の良い車は低額で、suvやワゴンなど重い車は高額になる。',
		kana: 'じどうしゃじゅうりょうぜいは、しゃけんじにしはらうぜいきんで、しゃりょうじゅうりょうにおうじてけいさんされる。けいりょうでねんぴのよいくるまはていがくで、えすゆーぶいやわごんなどおもいくるまはこうがくになる。',
	},
	{
		jp: '自賠責保険は、\n自動車事故で他人を死傷させた場合に最低限の補償を行う強制保険で、加入が法律で義務付けられる。\n未加入では車検を受けられない。',
		kana: 'じばいせきほけんは、じどうしゃじこでたにんをししょうさせたばあいにさいていげんのほしょうをおこなうきょうせいほけんで、かにゅうがほうりつでぎむづけられる。みかにゅうではしゃけんをうけられない。',
	},
	{
		jp: '車検は、\n道路運送車両法に基づく定期点検制度で、安全性や排ガス基準に適合しているかを確認する。\n通常2年ごとに受ける必要があり、整備不良車は通過できない。',
		kana: 'しゃけんは、どうろうんそうしゃりょうほうにもとづくていきてんけんせいどで、あんぜんせいやはいがすきじゅんにてきごうしているかをかくにんする。つうじょう2ねんごとにうけるひつようがあり、せいびふりょうしゃはつうかできない。',
	},
	{
		jp: '走行距離は、\nエンジンや足回りの使用状況を示す重要な指標である。\n過走行車は部品の摩耗が進み、査定額や中古市場での価値が低下するため、購入前に必ず確認する必要がある。',
		kana: 'そうこうきょりは、えんじんやあしまわりのしようじょうきょうをしめすじゅうようなしひょうである。かそうこうしゃはぶひんのまもうがすすみ、さていがくやちゅうこしじょうでのかちがていかするため、こうにゅうまえにかならずかくにんするひつようがある。',
	},
	{
		jp: '修復歴とは、\n事故などで車の骨格（フレーム）や重要部品が修理された履歴を指す。\n修復歴がある場合は、安全面の不安が残り、中古車査定で減額対象となる。',
		kana: 'しゅうふくれきとは、じこなどでくるまのこっかく（ふれーむ）やじゅうようぶひんがしゅうりされたりれきをさす。しゅうふくれきがあるばあいは、あんぜんめんのふあんがのこり、ちゅうこしゃさていでげんがくたいしょうとなる。',
	},
	{
		jp: '年式とは、\n車が初めて登録された年のことで、新しいほど中古車市場での価値は高くなる傾向にある。\n年式が古い車は価格が安いが、メンテナンス費用がかさむ可能性も考慮する必要がある。',
		kana: 'ねんしきとは、くるまがはじめてとうろくされたとしのことで、あたらしいほどちゅうこしゃしじょうでのかちはたかくなるけいこうにある。ねんしきがふるいくるまはかかくがやすいが、めんてなんすひようがかさむかのうせいもこうりょするひつようがある。',
	},
	{
		jp: 'ワンオーナー車とは、\n新車で購入されてから一度も所有者が変わっていない車のことである。\n整備履歴が明確で、大切に乗られてきた可能性が高いため、中古車市場で人気が高い。',
		kana: 'わんおーなーしゃとは、しんしゃでこうにゅうされてからいちどもしょゆうしゃがかわっていないくるまのことである。せいびりれきがめいかくで、たいせつにのられてきたかのうせいがたかいため、ちゅうこしゃしじょうでにんきがたかい。',
	},
	{
		jp: '認定中古車とは、\n自動車ディーラーが厳しい基準で点検や整備を行い、保証を付けて販売する高品質な中古車のことだ。\n価格は高めだが、購入後の安心感が大きなメリットである。',
		kana: 'にんていちゅうこしゃとは、じどうしゃでぃーらーがきびしいきじゅんでてんけんやせいびをおこない、ほしょうをつけてはんばいするこうひんしつなちゅうこしゃのことだ。かかくはたかめだが、こうにゅうごのあんしんかんがおおきなめりっとである。',
	},
	{
		jp: '車両本体価格とは、\n税金や手数料を含まない、車そのものの値段のことである。\n実際に支払う総額は、これに諸費用が加わるため、必ず見積もりで総支払額を確認しよう。',
		kana: 'しゃりょうほんたいかかくとは、ぜいきんやてすうりょうをふくまない、くるまそのもののねだんのことである。じっさいにしはらうそうがくは、これにしょひようがくわわるため、かならずみつもりでそうしはらいがくをかくにんしよう。',
	},
	{
		jp: 'オプション装備は、\n中古車の査定額に大きく影響する要素の一つである。\n純正ナビやサンルーフ、先進安全装備などが付いていると、査定額がプラスになることが多い。',
		kana: 'おぷしょんそうびは、ちゅうこしゃのさていがくにおおきくえいきょうするようそのひとつである。じゅんせいなびやさんるーふ、せんしんあんぜんそうびなどがついていると、さていがくがぷらすになることがおおい。',
	},
	{
		jp: 'グレードとは、\n同じ車種の中での装備や性能の違いによるランク分けのことだ。\n上位グレードは快適装備やエンジン性能が優れているため、中古車市場でも高く評価される。',
		kana: 'ぐれーどとは、おなじしゃしゅのなかでのそうびやせいのうのちがいによるらんくわけのことだ。じょういぐれーどはかいてきそうびやえんじんせいのうがすぐれているため、ちゅうこしゃしじょうでもたかくひょうかされる。',
	},
	{
		jp: '整備記録簿とは、\n過去に行われた点検や整備の内容を記録した書類である。\nこれがある車は、メンテナンス履歴が明確で信頼性が高く、査定でも有利になる。',
		kana: 'せいびきろくぼとは、かこにおこなわれたてんけんやせいびのないようをきろくしたしょるいである。これがあるくるまは、めんてなんすりれきがめいかくでしんらいせいがたかく、さていでもゆうりになる。',
	},
	{
		jp: 'リサイクル料金は、\n車を将来廃車にする際のリサイクル費用を、所有者が前もって支払うものだ。\n中古車購入時にも、前の所有者が預けたリサイクル券の料金を支払う必要がある。',
		kana: 'りさいくるりょうきんは、くるまをしょうらいはいしゃにするさいのりさいくるひようを、しょゆうしゃがまえもってしはらうものだ。ちゅうこしゃこうにゅうじにも、まえのしょゆうしゃがあずけたりさいくるけんのりょうきんをしはらうひつようがある。',
	},
	{
		jp: '試乗は、\n中古車の状態を自分の五感で確かめるための重要なステップである。\nエンジン音や乗り心地、操作性などをチェックし、納得した上で購入を決めよう。',
		kana: 'しじょうは、ちゅうこしゃのじょうたいをじぶんのごかんでたしかめるためのじゅうようなすてっぷである。えんじんおんやのりごこち、そうさせいなどをちぇっくし、なっとくしたうえでこうにゅうをきめよう。',
	},
	{
		jp: '中古車の保証には、\nディーラーが提供する手厚い保証から、販売店独自の短期的な保証まで様々だ。\n保証の範囲や期間をよく確認することが、安心してカーライフを送るための鍵となる。',
		kana: 'ちゅうこしゃのほしょうには、でぃーらーがていきょうするてあついほしょうから、はんばいてんどくじのたんきてきなほしょうまでさまざまだ。ほしょうのはんいやきかんをよくかくにんすることが、あんしんしてかーらいふをおくるためのかぎとなる。',
	}
];


// ゲームの状態を管理する変数
let currentSentence;
let kanaUnits; // かなをタイピング単位に分解した配列
let unitIndex; // 現在のタイピング単位のインデックス
let romaBuffer; // 入力途中のローマ字
let totalRomaTypedLength; // タイプ済みのローマ字の総数
let score; //スコアの変数
let gameStarted;


// かな文字列をタイピング単位に分解する関数
function parseKana(kanaStr) {
	const units = [];
	let i = 0;
	while (i < kanaStr.length) {
		// 2文字で1単位の拗音などを先にチェック
		if (i + 1 < kanaStr.length && romaMap[kanaStr.substring(i, i + 2)]) {
			units.push(kanaStr.substring(i, i + 2));
			i += 2;
		} else { // 1文字で1単位
			units.push(kanaStr.substring(i, i + 1));
			i += 1;
		}
	}
	return units;
}

// 初期化関数
function initializeGame() {
	//数値を初期化
	score = 0;
	totalRomaTypedLength = 0;
	//関数を更新
	updateScore();
	updateTypedCountDisplay();
	
	gameStarted = false;
	currentSentence = null;
	
	japaneseDisplay.innerText = '';
	kanaDisplay.innerText = '';
	startMessage.innerText = 'スペースキーを押して、スタート';
	startMessage.style.display = 'block';
	
	catImage.src = CAT_DEFAULT_IMAGE; // 初期画像をデフォルトの猫に設定


	// --- 猫のあくびを3秒ごとに表示する処理 ---
	// 仕様（推定）: 3秒ごとに `img/cat_yawn.png` に切り替え、短時間後に元の画像に戻す。
	// ミスタイプ表示（cat_mistype.png）と被らないように、ミスタイプ中は切替を行わない。
	function showCatYawnOnce() {
		if (!catImage) return;
		// 現在ミスタイプ画像が表示されている場合は切替しない
		if (catImage.src && catImage.src.indexOf('cat_mistype.png') !== -1) return;
		
		// 元の画像を記憶してからあくび画像をセット
		const previous = catImage.src;
		catImage.src = CAT_YAWN_IMAGE;
		
		// 短時間（1.0秒）後に元に戻す。ただしその間にミスタイプ画像になっていたら変更を戻さない。
		setTimeout(() => {
			if (catImage.src && catImage.src.indexOf('cat_mistype.png') === -1) {
				catImage.src = CAT_DEFAULT_IMAGE;
			}
		}, 1000);
	}
	
	// 10秒ごとに実行
	setInterval(showCatYawnOnce, 10000);
}



// ゲーム開始処理
function startGame() {
	if (gameStarted) return;
	gameStarted = true;
	startMessage.style.display = 'none';
	nextSentence();
}

// 次の文章に進む関数
function nextSentence() {
	unitIndex = 0;
	romaBuffer = '';

	const randomIndex = Math.floor(Math.random() * sentences.length);
	currentSentence = sentences[randomIndex];
	
	// かなをタイピング単位に分解
	kanaUnits = parseKana(currentSentence.kana);
	
	japaneseDisplay.innerText = currentSentence.jp;
	updateKanaDisplay();
}

// ふりがな表示を更新する関数
function updateKanaDisplay() {
	if (!kanaUnits) return;
	const typedKana = kanaUnits.slice(0, unitIndex).join('');
	const untypedKana = kanaUnits.slice(unitIndex).join('');
	kanaDisplay.innerHTML = `<span class="typed">${typedKana}</span><span class="untyped">${untypedKana}</span>`;
}

// スコアを更新する関数
function updateScore() {
	// ① スコアの数値を更新
	scoreDisplay.innerText = score;

	// ② ゲージを更新
	gaugeDisplay.innerText = '★'.repeat(score);

	// ③ スコアに応じてゲージの色を薄い黄色から濃い黄色へ変更
	if (score >= 11 ) {
		gaugeDisplay.style.color = '#6699FF'; //薄い青色
	} else if (score >= 10 ) {
		gaugeDisplay.style.color = '#6600FF'; //濃い紫色
	} else if (score >= 9 ) {
		gaugeDisplay.style.color = '#9966FF'; //うすい紫色
	} else if (score >= 8 ) {
		gaugeDisplay.style.color = '#FF00FF'; //濃いピンク色
	} else if (score >= 7 ) {
		gaugeDisplay.style.color = '#FF66FF'; //薄いピンク色
	} else if (score >= 6) {
		gaugeDisplay.style.color = '#FF0000'; //濃い赤色
	} else if (score >= 5) {
		gaugeDisplay.style.color = '#FF3366'; //薄い赤色
	} else if (score >= 4) {
		gaugeDisplay.style.color = '#FF7009'; //濃いオレンジ色
	} else if (score >= 3) {
		gaugeDisplay.style.color = '#F5A200'; // 薄いオレンジ色
	} else if (score >= 2) {
		gaugeDisplay.style.color = '#FFC300'; // 濃い黄色（ゴールドに近い）
	} else {
		gaugeDisplay.style.color = '#FFFFE0'; // とても薄い黄色（クリーム色に近い）
	}
}

// 入力文字数の数値を更新する関数
function updateTypedCountDisplay() {
	typedCountDisplay.innerText = totalRomaTypedLength;
}

// かなに対応するローマ字パターンを取得する関数
function getRomaPatterns(kanaUnit, nextKanaUnit) {
	if (kanaUnit === 'っ') {
		if (!nextKanaUnit || !romaMap[nextKanaUnit]) return [];
		return romaMap[nextKanaUnit].map(roma => roma[0]); // 次の単位の頭文字
	}

	if (kanaUnit === 'ん') {
		return ['nn']; // 常に 'nn' を返す
	}

	return romaMap[kanaUnit] || [];
}

// キーが押されたときの処理
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape') {
		initializeGame();
		return;
	}
	
	if (gameStarted && e.key === 'Tab') {
		e.preventDefault(); // ブラウザのデフォルトのTabキー操作を無効化
		nextSentence();     // 次の文章を読み込む関数を呼び出す
		return;             // スキップした後は、以降のキー判定は行わない
	}
	
	//スペースキーが押されたときだけゲーム開始する
	if (!gameStarted) {
		if (e.key === ' ' || e.key === '　') {
			startGame();
		}
		return; //ゲーム開始前は、タイピング処理に進まない
	}
	//有効なキーとして判定する
	if (!currentSentence || e.key.length !== 1 || !/^[a-z0-9,.\-\[\]()]$/.test(e.key)) {
		return;
	}

	const newBuffer = romaBuffer + e.key;
	const targetUnit = kanaUnits[unitIndex];
	const nextUnit = kanaUnits[unitIndex + 1];
	
	const patterns = getRomaPatterns(targetUnit, nextUnit);
	let isMatch = false;
	let isComplete = false;

	for (const pattern of patterns) {
		if (pattern === newBuffer) {
			isComplete = true;
			break;
		}
		if (pattern.startsWith(newBuffer)) {
			isMatch = true;
		}
	}

	if (isComplete) {
		totalRomaTypedLength += newBuffer.length;
		updateTypedCountDisplay();

		unitIndex++;
		romaBuffer = '';
		
		updateKanaDisplay();
	} else if (isMatch) {
		romaBuffer = newBuffer;
	} else {
		container.classList.add('mistype');
		catImage.src = CAT_MISTYPE_IMAGE; // ミスタイプ猫に切り替え
		
		setTimeout(() => {
			container.classList.remove('mistype');
		}, 200); // 〇〇秒後に元に戻す
		setTimeout(() => {
			catImage.src = CAT_DEFAULT_IMAGE; // デフォルト猫に戻す
		}, 3000); // 〇〇秒後に元に戻す
	}

	if (unitIndex === kanaUnits.length) {
		score++;
		updateScore();
		setTimeout(nextSentence, 100);
	}
});

// 最初にゲームを初期化
initializeGame();


/*【背景の動き】雪が降るアニメーション*/
// particles.jsの設定
particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 100,//この数値を変更すると雪の数が増減できる
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
    "color": {
      "value": "#000000"//中心の色  //黄色#FFFF00
    },
    "shape": {
      "type": "circle",//形状は画像を指定
      "stroke": {
        "width": 3,
        "color": "#00FFFF"//外側の色  //水色#00FFFF
      },
      "image": {
        "src": "/img/黄.png",//画像を指定
        "width": 120,
        "height": 120
      }
    },
    "opacity": {
      "value": 0.7,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.1,
        "sync": false
      }
    },
    "size": {
      "value": 5,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 20,
        "size_min": 0.1,
        "sync": false
      }
    },
    "line_linked": {
      "enable": false,
    },
    "move": {
      "enable": true,
      "speed": 0.3,//動きの速度
      "direction": "top",//落ちる方向（下はbottom）
      "random": true,//動きはランダム
      "straight": false,//動きをとどめない
      "out_mode": "out",//画面の外に出るように描写
      "bounce": false,//跳ね返りなし
      "attract": {
        "enable": true,
        "rotateX": 500,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": false,
      },
      "onclick": {
        "enable": false,
      },
      "resize": true
    }
  },
  "retina_detect": true
}); 

