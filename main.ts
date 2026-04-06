namespace SpriteKind {
    export const Ammo = SpriteKind.create()
    export const Enemyspaceship = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    plasma_ball = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 8 8 . . . . . . . 
        . . . . . . 8 9 9 8 . . . . . . 
        . . . . . . 6 9 9 6 . . . . . . 
        . . . . . . . 6 6 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, spaze_warior, 50, 0)
    pause(380)
    plasma_ball.setKind(SpriteKind.Ammo)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemyspaceship, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Ammo, SpriteKind.Enemyspaceship, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeScoreBy(1)
})
info.onScore(100, function () {
    game.showLongText("The enemy spaceships have gotten faster ", DialogLayout.Full)
    enemy_was_that_not_clear = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . 6 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . . . 6 6 
        `, -69, 0)
    plasma_ball = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 8 8 . . . . . . . 
        . . . . . . 8 9 9 8 . . . . . . 
        . . . . . . 6 9 9 6 . . . . . . 
        . . . . . . . 6 6 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, spaze_warior, 68, 0)
})
info.onScore(150, function () {
    game.showLongText("The enemy spaceships have gotten faster ", DialogLayout.Full)
    enemy_was_that_not_clear = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . 6 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . . . 6 6 
        `, -77, 0)
    plasma_ball = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 8 8 . . . . . . . 
        . . . . . . 8 9 9 8 . . . . . . 
        . . . . . . 6 9 9 6 . . . . . . 
        . . . . . . . 6 6 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, spaze_warior, 74, 0)
})
info.onScore(50, function () {
    game.showLongText("The enemy spaceships have gotten faster ", DialogLayout.Full)
    enemy_was_that_not_clear = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . 6 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . . . 6 6 
        `, -59, 0)
    plasma_ball = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 8 8 . . . . . . . 
        . . . . . . 8 9 9 8 . . . . . . 
        . . . . . . 6 9 9 6 . . . . . . 
        . . . . . . . 6 6 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, spaze_warior, 58, 0)
})
info.onScore(200, function () {
    game.showLongText("The enemy spaceships have gotten faster ", DialogLayout.Full)
    enemy_was_that_not_clear = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . 6 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . . . 6 6 
        `, -86, 0)
    plasma_ball = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . 8 8 . . . . . . . 
        . . . . . . 8 9 9 8 . . . . . . 
        . . . . . . 6 9 9 6 . . . . . . 
        . . . . . . . 6 6 . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, spaze_warior, 81, 0)
})
let enemy_was_that_not_clear: Sprite = null
let plasma_ball: Sprite = null
let spaze_warior: Sprite = null
game.showLongText("Welcome to space wariorz our special space training system you are here to destroy the enemy spaceships from evilcorp the more points you get the more they get faster but so does ur blaster press A to use blaster", DialogLayout.Full)
info.setLife(15)
tiles.setCurrentTilemap(tilemap`level1`)
spaze_warior = sprites.create(img`
    2 2 . . . . . . . . . . . . . . 
    2 4 2 . . . . . . . . . . . . . 
    2 4 4 2 . . . . . . . . . . . . 
    2 4 4 4 2 2 2 . . . . . . . . . 
    2 4 4 4 2 4 4 2 2 . . . . . . . 
    2 4 4 4 2 4 4 4 4 2 2 . . . . . 
    2 4 4 4 2 4 4 4 4 4 2 2 2 2 . . 
    2 2 2 2 2 2 2 2 2 2 2 9 9 2 2 . 
    2 2 2 2 2 2 2 2 2 2 2 9 9 2 2 . 
    2 4 4 4 2 4 4 4 4 4 2 2 2 2 . . 
    2 4 4 4 2 4 4 4 4 2 2 . . . . . 
    2 4 4 4 2 4 4 2 2 . . . . . . . 
    2 4 4 4 2 2 2 . . . . . . . . . 
    2 4 4 2 . . . . . . . . . . . . 
    2 4 2 . . . . . . . . . . . . . 
    2 2 . . . . . . . . . . . . . . 
    `, SpriteKind.Player)
spaze_warior.setStayInScreen(true)
spaze_warior.left = 0
controller.moveSprite(spaze_warior, 0, 68)
game.onUpdateInterval(700, function () {
    enemy_was_that_not_clear = sprites.createProjectileFromSide(img`
        . . . . . . . . . . . . . . 6 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . 6 6 4 4 6 6 6 6 6 6 6 6 6 6 6 
        . . 6 6 6 6 9 9 9 9 9 6 9 9 9 6 
        . . . . . 6 6 9 9 9 9 6 9 9 9 6 
        . . . . . . . 6 6 9 9 6 9 9 9 6 
        . . . . . . . . . 6 6 6 9 9 9 6 
        . . . . . . . . . . . . 6 9 9 6 
        . . . . . . . . . . . . . 6 9 6 
        . . . . . . . . . . . . . . 6 6 
        `, -50, 0)
    enemy_was_that_not_clear.y = randint(1, 120)
    enemy_was_that_not_clear.setKind(SpriteKind.Enemyspaceship)
})
