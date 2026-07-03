# ボス討伐ボーナスXP
advancement revoke @s only solo:kill_boss
scoreboard players add @s solo_xp 50
tellraw @s [{"text":"[システム] ","color":"aqua","bold":true},{"text":"強大な魔力を吸収した —— ","color":"light_purple"},{"text":"+50 XP","color":"aqua","bold":true}]
playsound minecraft:entity.player.levelup master @s ~ ~ ~ 1 0.8
