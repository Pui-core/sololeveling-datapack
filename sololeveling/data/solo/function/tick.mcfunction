# 毎tick処理

# 新規プレイヤー初期化（solo_level 未設定なら init）
execute as @a unless score @s solo_level = @s solo_level run function solo:player/init

# トリガー処理
execute as @a[scores={solo_status=1..}] at @s run function solo:player/status
execute as @a[scores={solo_arise=1..}] at @s run function solo:player/arise
scoreboard players set @a solo_status 0
scoreboard players set @a solo_arise 0
scoreboard players enable @a solo_status
scoreboard players enable @a solo_arise

# レベルアップ判定
execute as @a if score @s solo_xp >= @s solo_xpreq run function solo:player/levelup

# MP自動回復（2秒ごとに+1）
scoreboard players add #global solo_timer 1
execute if score #global solo_timer matches 40.. run function solo:mana_regen
