export abstract class Enemy {
    protected _currentHp: number
    protected _maxHp: number
    
    constructor(maxHp: number) {
        this._maxHp = maxHp
        this._currentHp = maxHp
    }
    get hp(): number {
        return this._currentHp
    }
    get maxHp(): number {
        return this._maxHp
    }
    get isAlive(): boolean {
        return this._currentHp > 0
    }
    receiveDamage(amount: number): void{
        this._currentHp -= amount
        if(this._currentHp < 0) {
            this._currentHp = 0
        }
    }
    pickOpponent(combatants: Enemy[]): Enemy | null {
        const aliveOpponents = 
        if (aliveOpponents.length === 0) {
            return null
        }
    }
}





