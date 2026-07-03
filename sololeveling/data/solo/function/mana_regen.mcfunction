# 2秒ごとのMP回復
scoreboard players set #global solo_timer 0
execute as @a if score @s solo_mana < @s solo_manamax run scoreboard players add @s solo_mana 1
