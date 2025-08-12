import java.util.Scanner;

public class GradeCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int []marks = new int[6];
        for(int i=0;i<marks.length;i++){
            marks[i] = sc.nextInt();
        }
        int total =0;
        String grade = "";
        for(int i =0;i<marks.length;i++){
            total += marks[i];
            if(marks[i]<35){
                grade ="F";
            }
        }
        int average = total / marks.length;
        if(grade.equals("")) {
            if (average >= 90) {
                grade ="A";
            }
            if (average >= 75) {
                grade ="B";
            }
            if (average >= 60) {
                grade ="C";
            }
            if (average == 35) {
                grade ="D";
            }
            if(average <35){
                grade = "F";
            }
        }
        System.out.println("total: "+total+" Avarage: "+average+" Grade : "+grade);

    }
}
