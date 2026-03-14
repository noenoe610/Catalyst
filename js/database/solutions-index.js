// js/database/solutions-index.js
// Combines all solution databases into one object

// This file expects these variables to be already loaded:
// - BEHAVIORAL_SOLUTIONS (from solutions-behavioral.js)
// - ENVIRONMENTAL_SOLUTIONS (from solutions-environmental.js)
// - AGE_SPECIFIC_SOLUTIONS (from solutions-age-specific.js - if you have it)
// - MEDICAL_SOLUTIONS (from solutions-medical.js - if you have it)

const CATALYST_SOLUTION_DATABASE = {
    // Combine all solution categories using spread operator
    ...BEHAVIORAL_SOLUTIONS,
    ...ENVIRONMENTAL_SOLUTIONS,
    
    // Add these if you have them (comment out if you don't):
    // ...AGE_SPECIFIC_SOLUTIONS,
    // ...MEDICAL_SOLUTIONS,
    
    // Fallback default solution - always include this
    'general_default_help_me_understand': {
        title: "Comprehensive Litter Box Solution",
        archetype: "Understanding Seeker",
        urgency: "MEDIUM",
        primaryAction: "Add more litter boxes, increase cleaning frequency, and schedule veterinary check",
        timeline: "1 week",
        content: `
            <div class="section-title">🎯 Multi-Factor Assessment</div>
            <p><strong>Add more litter boxes, increase cleaning frequency, and schedule veterinary check to rule out medical causes.</strong></p>
            
            <div class="why-section">
                <h4>Why comprehensive approach works:</h4>
                <p>Most litter box problems stem from accessibility (not enough boxes), cleanliness (cats prefer clean boxes), or medical issues. This multi-pronged approach addresses the most common causes systematically.</p>
            </div>
            
            <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
                <strong>🏆 Success metric:</strong> Normal elimination patterns for 1 week
            </div>
            
            <div class="section-title">📋 Implementation Steps</div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Schedule veterinary examination within 1 week</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Add at least 1 more litter box in different location</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Clean all boxes 2x daily for 1 week</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Try unscented clumping clay litter</span>
            </div>
            
            <div class="section-title">🔄 Backup Solution</div>
            <p><strong>If basic interventions don't help within 2 weeks:</strong> Try different litter types, relocate boxes to quieter areas, add pheromone diffusers, increase play and enrichment to reduce stress.</p>
            
            <div class="section-title">⚠️ Escalation Path</div>
            <p><strong>If problems persist beyond 3-4 weeks:</strong> Request referral to veterinary behaviorist for comprehensive assessment. May require specialized testing or behavioral modification protocols.</p>
        `
    },
    
    'general_default_just_tell_me': {
        title: "Quick Fix Protocol",
        archetype: "Crisis Handler",
        urgency: "MEDIUM",
        content: `
            <div class="section-title">🎯 IMMEDIATE ACTIONS</div>
            
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Add 1-2 more litter boxes TODAY</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Clean all boxes 2x daily</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Schedule vet appointment this week</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Use enzyme cleaner on all accident areas</span>
            </div>
            
            <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
                <strong>🏆 Success metric:</strong> Improvement within 5-7 days
            </div>
            
            <div class="section-title">🔄 If This Doesn't Work</div>
            <p>Call vet if no improvement after 1 week - may need medical evaluation or behavioral consultation.</p>
        `
    },
    
    'general_default_step_by_step': {
        title: "Week-by-Week Action Plan",
        archetype: "Step-by-Step Follower",
        urgency: "MEDIUM",
        content: `
            <div class="section-title">📋 Week 1: Setup & Observation</div>
            
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span><strong>Day 1:</strong> Purchase 2 additional litter boxes and enzyme cleaner</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span><strong>Day 2:</strong> Set up new boxes in different rooms</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span><strong>Day 3:</strong> Schedule veterinary appointment</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span><strong>Days 4-7:</strong> Clean all boxes 2x daily, document progress</span>
            </div>
            
            <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
                <strong>🏆 Success metric:</strong> 50% reduction in accidents by end of Week 2
            </div>
            
            <div class="section-title">📋 Week 2: Refinement</div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Veterinary visit - get medical clearance</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Adjust box locations based on cat's preferences</span>
            </div>
            <div class="step-item">
                <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                <span>Continue monitoring and documenting</span>
            </div>
        `
    }
};

// Optional: Log database size for debugging
console.log('✅ Solution database loaded:', Object.keys(CATALYST_SOLUTION_DATABASE).length, 'solutions');