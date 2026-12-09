cmake_minimum_required(VERSION 3.6.0)

add_library(frida-check
    SHARED

    src/main/jni/frida-check.c)
target_compile_options(frida-check PRIVATE -fstack-protector-strong -D_FORTIFY_SOURCE=2)

set_target_properties(frida-check PROPERTIES LINK_FLAGS "-Wl,-z,relro,-z,now,-z,noexecstack")
