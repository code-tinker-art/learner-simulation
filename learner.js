class SkippingLearner {
    #target;
    #globalHighScore = 0;

    constructor(
        distraction_rate = 0.5,
        attempts = 5,
        motivation_boost = 0.04,
        fatigue_penalty = 0.1,
        goal = 20
    ) {
        this.distraction_rate = distraction_rate;
        this.motivation_boost = motivation_boost;
        this.fatigue_penalty = fatigue_penalty;
        this.#target = goal;
        this.attempts = attempts;
        this.stats = [];
    }

    startLearning() {
        for (let attempt = 1; attempt <= this.attempts; attempt++) {
            let currentScore = 0;
            const startFocus = this.#getCurrentFocus();

            for (let i = 0; i < this.#target; i++) {
                if (this.willQuit()) break;

                currentScore++;
                this.#applyFocusBoost();
            }

            // Update Global High Score
            if (currentScore > this.#globalHighScore) {
                this.#globalHighScore = currentScore;
            }

            // Store detailed metrics
            this.stats.push({
                "Attempt": attempt,
                "Score": currentScore,
                "Goal %": ((currentScore / this.#target) * 100).toFixed(1) + "%",
                "Start Focus": startFocus + "%",
                "End Focus": this.#getCurrentFocus() + "%",
                "Status": currentScore === this.#target ? "🏆 Completed" : "❌ Quit Early"
            });

            // Apply fatigue for the next attempt
            this.distraction_rate = Math.min(1, this.distraction_rate + this.fatigue_penalty);
        }
        this.showFinalReport();
    }

    #applyFocusBoost() {
        this.distraction_rate = Math.max(0, this.distraction_rate - this.motivation_boost);
    }

    #getCurrentFocus() {
        return ((1 - this.distraction_rate) * 100).toFixed(0);
    }

    willQuit() {
        return Math.random() < this.distraction_rate;
    }

    showFinalReport() {
        console.log("\n--- 📊 DETAILED LEARNING ANALYTICS ---");
        console.table(this.stats);

        console.log("--------------------------------------");
        console.log(`⭐ GLOBAL HIGH SCORE: ${this.#globalHighScore} / ${this.#target}`);
        console.log(`📈 OVERALL SUCCESS: ${this.stats.filter(s => s.Score === this.#target).length} attempts completed.`);
        console.log("--------------------------------------");
    }
}

function randomNumber_forLearning(multiplier) {
    return Math.random() * multiplier;
}

for (let i = 0; i < 10; i++) {
    const l = new SkippingLearner(Math.random(), 5, randomNumber_forLearning(0.08), randomNumber_forLearning(0.05), 100);
    l.startLearning();
}
