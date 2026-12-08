-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# JavaScript köprüsü
-keepclassmembers class com.kendinisina.app.MainActivity$Bridge {
    @android.webkit.JavascriptInterface <methods>;
}
