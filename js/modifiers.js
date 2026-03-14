// js/modifiers.js

class SolutionModifier {
    constructor(coreSolution, assessmentData) {
        this.core = coreSolution;
        this.answers = assessmentData;
        this.modifications = [];
    }

    applyAllModifiers() {
        this.modifyBoxCount();
        this.modifyUrgency();
        this.modifyBoxType();
        this.modifyTone();
        
        return this.buildModifiedSolution();
    }

    modifyBoxCount() {
        if (!this.core) {
            console.warn('⚠️ No core solution to modify');
            return;
        }
        
        const cats = this.answers.cats;
        const currentBoxes = parseInt(this.answers.litter_boxes);
        
        let recommendedBoxes;
        
        switch(cats) {
            case '1':
                recommendedBoxes = 2;
                break;
            case '2':
                recommendedBoxes = 3;
                break;
            case '3+':
                recommendedBoxes = 4;
                break;
            default:
                recommendedBoxes = 2;
        }

        const boxesToAdd = Math.max(0, recommendedBoxes - currentBoxes);
        
        if (boxesToAdd > 0) {
            this.modifications.push({
                type: 'box_count',
                priority: 'HIGH',
                message: `Add ${boxesToAdd} more litter box${boxesToAdd > 1 ? 'es' : ''} (you currently have ${currentBoxes}, need ${recommendedBoxes} total)`
            });
        }

        this.core.recommendedBoxCount = recommendedBoxes;
        this.core.currentBoxDeficit = boxesToAdd;
    }

    modifyUrgency() {
        if (!this.core) return;
        
        const duration = this.answers.duration;
        
        const urgencyMap = {
            'just_started': 'HIGH',
            'about_a_week': 'MEDIUM',
            'several_weeks': 'MEDIUM',
            'months_ongoing': 'LOW'
        };
        
        this.core.urgencyLevel = urgencyMap[duration] || 'MEDIUM';
    }

    modifyBoxType() {
        if (!this.core) return;
        
        const boxType = this.answers.box_type;
        
        if (boxType === 'all_covered') {
            this.modifications.push({
                type: 'box_type_critical',
                priority: 'HIGH',
                message: '❌ Remove ALL covers from litter boxes immediately'
            });
        }
    }

    modifyTone() {
        if (!this.core) return;
    }

    buildModifiedSolution() {
        return {
            ...this.core,
            modifications: this.modifications
        };
    }
}

class SolutionContentModifier {
    constructor(modifiedSolution) {
        this.solution = modifiedSolution;
    }

    injectModifications() {
        let content = this.solution.content || '';

        if (this.solution.currentBoxDeficit > 0) {
            const boxWarning = `
                <div style="background: rgba(245, 158, 11, 0.15); color: #1F2937; padding: 0.75rem; border-radius: 8px; margin: 0 0 1rem 0; border: 2px solid #f59e0b;">
                    <strong style="color: #1F2937;">⚠️ Box Count Critical:</strong> You need ${this.solution.currentBoxDeficit} more box${this.solution.currentBoxDeficit > 1 ? 'es' : ''} 
                    (current → ${this.solution.recommendedBoxCount} total)
                </div>
            `;
            content = boxWarning + content;
        }

        const criticalMods = (this.solution.modifications || []).filter(m => 
            m.priority === 'HIGH' || m.priority === 'CRITICAL'
        );
        
        if (criticalMods.length > 0) {
            const warnings = criticalMods.map(m => `
                <div class="step-item">
                    <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                    <span>${m.message}</span>
                </div>
            `).join('');
            
            const criticalSection = `
                <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid var(--emergency-red); padding: 1rem; border-radius: 8px; margin: 0 0 1rem 0;">
                    <div class="section-title" style="color: var(--emergency-red);">⚠️ Critical Actions Required</div>
                    ${warnings}
               </div>
            `;
            content = criticalSection + content;
        }

        return content;
    }
}

console.log('✅ Modifiers loaded');