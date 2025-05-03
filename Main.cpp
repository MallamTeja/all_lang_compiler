#include <iostream>

int main() {
    int count = 1;
    while (count <= 6) {
        if (count < 6) {
            std::cout << "nooo yatzy" << std::endl;
        } else {
            std::cout << "yatzy:" << std::endl;
        }
        count++;
    }
    return 0;
}
