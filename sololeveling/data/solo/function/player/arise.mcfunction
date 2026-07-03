# 影の兵士召喚（ARISE）
execute if score @s solo_level matches ..9 run return run tellraw @s [{"text":"[システム] ","color":"aqua","bold":true},{"text":"影の抽出はLv10で解放されます。","color":"red"}]
execute if score @s solo_mana matches ..4 run return run tellraw @s [{"text":"[システム] ","color":"aqua","bold":true},{"text":"MPが足りません（必要MP: 5）。","color":"red"}]

scoreboard players remove @s solo_mana 5

data modify storage solo:args owner set from entity @s UUID
function solo:player/arise_summon with storage solo:args

# 召喚直後の個体をチームへ（発光を紫に）
team join solo_shadows @e[type=minecraft:wolf,tag=solo_shadow_new,distance=..4]
tag @e[type=minecraft:wolf,tag=solo_shadow_new,distance=..4] remove solo_shadow_new

title @s title [{"text":"A R I S E","color":"dark_purple","bold":true}]
tellraw @s [{"text":"[システム] ","color":"dark_purple","bold":true},{"text":"影の兵士が戦列に加わりました。","color":"light_purple"}]
playsound minecraft:entity.wither.ambient master @s ~ ~ ~ 0.8 0.7
particle minecraft:large_smoke ~ ~0.5 ~ 0.5 0.5 0.5 0.02 60
