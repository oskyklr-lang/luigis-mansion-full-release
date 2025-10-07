namespace SpriteKind {
    export const Door = SpriteKind.create()
    export const Key = SpriteKind.create()
    export const Boss = SpriteKind.create()
    export const Painting = SpriteKind.create()
    export const Mario = SpriteKind.create()
}
/**
 * --- Globální proměnné ---
 */
// --- Boss ---
function spawnBoss () {
    boss = sprites.create(img`
        ................................
        ............ff.ff.ff............
        ............f5ff1f5f............
        ............f545115f............
        ............f4f4524f............
        ..........fff111111fff..........
        ........ff111111111111ff........
        .......f1111111111111111f.......
        ......f111111111111111111f......
        .....fb1111111111111111111f.....
        .....fb1111111111111111111f.....
        ....fbb11111111fcb11ffb11f1f....
        ....fbb11111111bffffbbfff11f....
        ....fbb111111111bbcc11cc111f....
        ...f1bb11111111111c1111c1111f...
        ...f1bbb1111111111cc11cc1111f...
        ...f1bbb1111111111ff11ff1111f...
        ...f1bbbb111111f111111111111f...
        ...f1bf1bb111112ff111111f21bf...
        ...fff1111bb11126bffffffb2bf1f..
        fff.f11111bbbb12b12b2b2b1bbfb1f.
        f11f111111bbbbbb212222221bbfbb1f
        fbbf1111ffbbbbbb23332222bbfbbb1f
        .f1bffffbbbbbbbbb333322bbbfffff.
        ..ffbbf111bbbbbbbb333bbbbf......
        ....ffff1111bbbbbbbbbbbbf.......
        ........ff1111bbbbbbbbff........
        ..........fff111111fff..........
        .............ffffff.............
        ................................
        ................................
        ................................
        `, SpriteKind.Boss)
    boss.setPosition(80, 60)
    boss.setVelocity(40, 30)
    boss.setBounceOnWall(true)
    bossHealth = 7
}
// --- Kontakt hráče s duchem ---
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (player2, ghost) {
    ghost.destroy(effects.spray, 150)
    info.changeLifeBy(-1)
})
// --- Střelba světlem ---
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    light2 = sprites.createProjectileFromSprite(img`
        . b b b b b b b b b b b b b b . 
        . . . . . . . . . . . . . . b . 
        . . b b b b b b b b b b b b b . 
        . . b . . . . . . . . . . . . . 
        . . b b b b b b b b b b b b . . 
        . . . . . . . . . . . . . b . . 
        . . . b b b b b b b b b b b . . 
        . . . b . . . . . . . . . . . . 
        . . . b b b b b b b b b b . . . 
        . . . . . . . . . . . . b . . . 
        . . . . b b b b b b b b b . . . 
        . . . . b . . . . . . . . . . . 
        . . . . b b b b b b b b . . . . 
        . . . . . . . . . . . b . . . . 
        . . . . . b b b b b b b . . . . 
        . . . . . b . . . . . . . . . . 
        `, luigi, 0, -110)
})
// --- Spawn ducha ---
function spawnGhost () {
    ghost = sprites.create(img`
        . . . . . f f f f f . . . . . . 
        . . . f f b b b b b f f . . . . 
        . . f b b 1 1 1 1 1 b b f . . . 
        . f b 1 1 1 1 1 1 1 1 1 b f . . 
        . f b f 1 f 1 1 1 1 1 1 b f . . 
        f b 1 f 1 f 1 1 1 1 f f 1 b f . 
        f b 1 1 1 1 1 1 1 f 1 1 f b f . 
        f b 2 1 2 1 2 1 1 1 1 1 f b f . 
        f b 2 2 2 2 2 1 1 1 1 f 1 1 b f 
        f b 2 2 2 2 2 1 1 1 1 1 1 1 b f 
        . f b 2 2 2 2 2 1 1 1 1 1 1 b f 
        . f b 2 1 2 1 2 1 1 1 1 b b f . 
        . . f b b b 1 1 1 1 b b f f . . 
        . . . f f f b b b b f f . . . . 
        . . . . . . f f f f . . . . . . 
        `, SpriteKind.Enemy)
    ghost.setPosition(Math.randomRange(20, 140), Math.randomRange(20, 100))
    ghost.setVelocity(Math.randomRange(-30, 30), Math.randomRange(-30, 30))
    ghost.setBounceOnWall(true)
    ghostsLeft += 1
}
// --- Projdi zlatými dveřmi ---
sprites.onOverlap(SpriteKind.Player, SpriteKind.Door, function (player2, door) {
    level += 1
    if (level <= 4) {
        // postupně více duchů
        startRoom(level * 2)
    }
})
// --- Zásah bosse ---
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss, function (proj, boss) {
    proj.destroy()
    boss.startEffect(effects.trail, 100)
    bossHealth += -1
    if (bossHealth <= 0) {
        boss.destroy(effects.disintegrate, 500)
        // Objeví se obraz Maria
        painting = sprites.create(img`
            4 5 5 4 4 5 5 4 
            5 . 2 2 2 . . 5 
            4 2 2 1 2 2 2 4 
            4 e d d d e . 4 
            5 d f d f d . 5 
            4 5 5 4 4 5 5 4 
            `, SpriteKind.Painting)
        painting.setPosition(80, 60)
    }
})
// --- Sebrání obrazu → objeví se Mario a konec hry ---
sprites.onOverlap(SpriteKind.Player, SpriteKind.Painting, function (player2, painting) {
    painting.destroy()
    mario = sprites.create(img`
        . a a a a a a . 
        a a a a a 1 a a 
        a a a a a a 1 a 
        . a a a a a a . 
        . . a a a a . . 
        . . . a a . . . 
        `, SpriteKind.Mario)
    mario.setPosition(79, 76)
    game.over(true, effects.confetti)
})
// --- Zásah běžného ducha ---
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (proj, ghost) {
    ghost.destroy(effects.disintegrate, 150)
    proj.destroy()
    info.changeScoreBy(1)
    ghostsLeft += -1
    // Po vyčištění místnosti spadne klíč
    if (ghostsLeft == 0) {
        key = sprites.create(img`
            . e e e . . 
            . e e e . . 
            . e e 5 . . 
            . e e e . . 
            . e e e . . 
            `, SpriteKind.Key)
        key.setPosition(80, 24)
        key.setBounceOnWall(false)
    }
})
// --- Seber klíč → objeví se zlaté dveře ---
sprites.onOverlap(SpriteKind.Player, SpriteKind.Key, function (player2, key) {
    key.destroy()
    goldenDoor = sprites.create(img`
        . . 5 5 5 5 . . 
        . . 5 5 5 5 . . 
        . . 5 5 5 5 . . 
        . . 5 5 5 e . . 
        . . 5 5 5 5 . . 
        . . 5 5 5 5 . . 
        `, SpriteKind.Door)
    goldenDoor.setPosition(80, 20)
})
// --- Start místnosti ---
// level 1–3: duchové + klíč → zlaté dveře
// level 4: boss se 7 životy
function startRoom (numGhosts: number) {
    ghostsLeft = 0
    if (goldenDoor) {
        goldenDoor.destroy()
    }
    scene.setBackgroundColor(15)
    if (level < 4) {
        for (let index = 0; index < numGhosts; index++) {
            spawnGhost()
        }
    } else {
        spawnBoss()
    }
}
let goldenDoor: Sprite = null
let key: Sprite = null
let mario: Sprite = null
let painting: Sprite = null
let ghostsLeft = 0
let ghost: Sprite = null
let light2: Sprite = null
let boss: Sprite = null
let luigi: Sprite = null
let bossHealth = 0
let level = 0
level = 1
bossHealth = 10
// --- Luigi ---
luigi = sprites.create(img`
    . . . 7 7 7 . . . 
    . . 7 7 1 7 7 7 . 
    . . e d d d e . . 
    . . d f d f d . . 
    . 2 d e e e d . . 
    . 7 6 7 7 7 6 7 . 
    . 1 5 6 6 6 5 1 . 
    . . e e . e e . . 
    `, SpriteKind.Player)
controller.moveSprite(luigi)
luigi.setStayInScreen(true)
info.setScore(0)
info.setLife(1)
// --- Spusť 1. místnost ---
startRoom(4)
forever(function () {
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a0400041e000400080001191000140001201c002000011e28002c000120340038000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a0400042c0000000400011b08000c0001191000140001201c002000011e28002c0001203000340001193c00400003050608`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a040004300004000800011d0c001000011d14001800011d1c002000011d2400280001192c003000012034003800011b3c0040000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a0400040c000400080001190c0010000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a040004300004000800011d0c001000011d14001800011d1c002000011d2400280001192c003000012034003800011b3c0040000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a0400042a000400080001190c001000011d14001800011920002400011924002800011934003800011b3c0040000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a040004300004000800011d0c001000011d14001800011d1c002000011d2400280001192c003000012034003800011b3c0040000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a04000424000400080001190c001000011d1c002000011924002800011934003800011b3c0040000119`), music.PlaybackMode.UntilDone)
    music.play(music.createSong(hex`0078000408020104001c00100500640000041e000004000000000000000000000000000a040004360004000800011b0c001000011b14001800011b1c002000011b2400280001192c003000011e30003400011934003800011b3c0040000119`), music.PlaybackMode.UntilDone)
})
