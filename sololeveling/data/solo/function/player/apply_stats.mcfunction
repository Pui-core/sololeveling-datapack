# レベルに応じたステータス反映（Lv40で上限）
scoreboard players operation #eff solo_calc = @s solo_level
execute if score #eff solo_calc matches 41.. run scoreboard players set #eff solo_calc 40

# 最大体力 = 20 + (レベル - 1)
scoreboard players set #hp solo_calc 19
scoreboard players operation #hp solo_calc += #eff solo_calc
execute store result storage solo:args hp double 1 run scoreboard players get #hp solo_calc

# 攻撃力 = 1 + 0.25 x レベル
scoreboard players operation #atk solo_calc = #eff solo_calc
scoreboard players operation #atk solo_calc *= #c25 solo_calc
scoreboard players add #atk solo_calc 100
execute store result storage solo:args atk double 0.01 run scoreboard players get #atk solo_calc

# 移動速度 = 0.1 + 0.002 x レベル
scoreboard players operation #spd solo_calc = #eff solo_calc
scoreboard players operation #spd solo_calc *= #two solo_calc
scoreboard players add #spd solo_calc 100
execute store result storage solo:args spd double 0.001 run scoreboard players get #spd solo_calc

function solo:player/set_attr with storage solo:args
