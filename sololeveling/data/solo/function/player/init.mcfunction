# 新規プレイヤーの初期化
scoreboard players set @s solo_level 1
scoreboard players set @s solo_xp 0
scoreboard players set @s solo_xpreq 10
scoreboard players set @s solo_mana 10
scoreboard players set @s solo_manamax 10
function solo:player/apply_stats

tellraw @s [{"text":"[システム] ","color":"aqua","bold":true},{"text":"あなたは『プレイヤー』の資格を得ました。","color":"white"}]
tellraw @s [{"text":"[システム] ","color":"aqua","bold":true},{"text":"Mobを倒してXPを獲得し、レベルアップしましょう。","color":"gray"}]
playsound minecraft:block.beacon.activate master @s ~ ~ ~ 1 1.5
