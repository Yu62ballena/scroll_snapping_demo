document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.getElementById('main-wrapper');
    const dots = document.querySelectorAll('.dot');
    const sections = document.querySelectorAll('.page');
    
    let currentIndex = 0;
    let isAnimating = false; // アニメーション中かどうか、大事な お守り！

    // 1. ページを切り替える 魔法の関数！
    function goToPage(index) {
        if (index < 0 || index >= sections.length) return; // 範囲外なら 何もしないよ
        
        currentIndex = index;
        isAnimating = true;

        // wrapper を動かして、スルッと移動！
        wrapper.style.transform = `translateY(-${currentIndex * 100}%)`;

        // ドットのアクティブを 切り替えるよ
        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // アニメーションが終わるまで、次の入力を 待ってもらうね (800ms)
        setTimeout(() => {
            isAnimating = false;
        }, 850); 
    }

    // 2. マウスホイールの 動きを 監視するよ！
    window.addEventListener('wheel', (e) => {
        if (isAnimating) return; // アニメーション中なら 何もしないよ

        if (e.deltaY > 0) {
            // 下にスクロール
            goToPage(currentIndex + 1);
        } else if (e.deltaY < 0) {
            // 上にスクロール
            goToPage(currentIndex - 1);
        }
    }, { passive: false });

    // 3. キーボードの「上下」ボタンも 対応しちゃう！
    window.addEventListener('keydown', (e) => {
        if (isAnimating) return;

        if (e.key === 'ArrowDown') {
            goToPage(currentIndex + 1);
        } else if (e.key === 'ArrowUp') {
            goToPage(currentIndex - 1);
        }
    });

    // 4. ドットをクリックして 好きなページへ！
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            if (isAnimating) return;
            const targetIndex = parseInt(dot.getAttribute('data-target'));
            goToPage(targetIndex);
        });
    });

    // 5. おまけ：スマホの「スワイプ」も ちょっと 対応
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    window.addEventListener('touchmove', (e) => {
        if (isAnimating) return;
        const touchEndY = e.touches[0].clientY;
        const diff = touchStartY - touchEndY;

        if (Math.abs(diff) > 50) { // 50px以上動いたら スワイプとみなすよ
            if (diff > 0) {
                goToPage(currentIndex + 1);
            } else {
                goToPage(currentIndex - 1);
            }
        }
    }, { passive: false });
});
