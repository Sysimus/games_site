// --- SECTION 4: AI STRATEGY (The Mind) ---

function runAITurn(playerId) {
    console.log(`AI thinking for ${playerId}...`);
    
    // Safety check: Does AI still exist?
    const myTerritories = territoryIds.filter(id => riskState.territories[id]?.owner === playerId);
    if (myTerritories.length === 0) {
        console.log(`${playerId} has been defeated.`);
        setTimeout(nextPhase, 500);
        return;
    }

    // 1. REINFORCE PHASE
    if (riskState.currentPhase === "REINFORCE") {
        executeAIReinforce(playerId, myTerritories);
    }
    
    // 2. ATTACK PHASE
    else if (riskState.currentPhase === "ATTACK") {
        executeAIAttack(playerId, myTerritories);
    }
    
    // 3. FORTIFY PHASE
    else if (riskState.currentPhase === "FORTIFY") {
        executeAIFortify(playerId);
    }

    // Move to next phase after a delay so the human can see what happened
    setTimeout(() => {
        // Only progress if it's still this AI's turn (prevents double-skipping)
        if (riskState.players[riskState.currentPlayerIndex] === playerId) {
            nextPhase();
        }
    }, 1500);
}

function executeAIReinforce(playerId, myTerritories) {
    // Safety check for empty territories already handled in runAITurn
    while (riskState.remainingReinforcements > 0) {
        const target = myTerritories[Math.floor(Math.random() * myTerritories.length)];
        riskState.territories[target].troops++;
        riskState.remainingReinforcements--;
    }
    logBattle(`AI ${playerId} reinforced their positions.`);
    updateVisuals();
}

function executeAIAttack(playerId, myTerritories) {
    // AI only attacks if it has a territory with more than 3 troops (aggressive)
    const aggressiveTerritories = myTerritories.filter(id => riskState.territories[id].troops > 3);

    aggressiveTerritories.forEach(sourceId => {
        const neighbors = adjacencyList[sourceId];
        const enemies = neighbors.filter(n => riskState.territories[n].owner !== playerId);
        
        if (enemies.length > 0) {
            const targetId = enemies[Math.floor(Math.random() * enemies.length)];
            
            // These functions MUST be available in the global scope (risk.html or engine.js)
            if (typeof resolveBattle === "function") {
                const attackerTroops = riskState.territories[sourceId].troops - 1;
                const defenderTroops = riskState.territories[targetId].troops;
                
                const result = resolveBattle(attackerTroops, defenderTroops);
                applyBattleResults(sourceId, targetId, result);
            }
        }
    });
    updateVisuals();
}

function executeAIFortify(playerId) {
    // Standard AI behavior: Skip fortify to keep game speed up
    console.log(`AI ${playerId} finished maneuvers.`);
}