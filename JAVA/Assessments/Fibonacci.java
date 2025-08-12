public class Fibonacci {
    public static void main(String[] args) {
        int a=0;
        int b=1;
        int i =0;
        System.out.print(a+" ");
        System.out.print(b);
        while(i<5){
            int sum = a+b;
            System.out.print(" "+sum);
            a=b;
            b=sum;
            i++;
        }
    }
}
