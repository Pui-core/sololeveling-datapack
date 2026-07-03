# レベルアップ処理
scoreboard players operation @s solo_xp -= @s solo_xpreq
scoreboard players add @s solo_level 1

# 必要XP = レベル x 10
scoreboard players operation @s solo_xpreq = @s solo_level
scoreboard players operation @s solo_xpreq *= #ten solo_calc

# 最大MP +2 & 全回復
scoreboard players add @s solo_manamax 2
scoreboard players operation @s solo_mana = @s solo_manamax

function solo:player/apply_stats

title @s title [{"text":"LEVEL UP!","color":"aqua","bold":true}]
title @s subtitle [{"text":"Lv. ","color":"white"},{"score":{"name":"@s","objective":"solo_level"},"color":"yellow","bold":true}]
playsound minecraft:ui.toast.challenge_complete master @s ~ ~ ~ 1 1.2
particle minecraft:enchant ~ ~1 ~ 0.5 1 0.5 1 100

# Lv10で影の抽出解放
execute if score @s solo_level matches 10 run function solo:player/unlock_arise

# 複数レベルアップの連鎖判定
execute if score @s solo_xp >= @s solo_xpreq run function solo:player/levelup
