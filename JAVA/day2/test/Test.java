package test;

class Student{
	static {
		System.out.println("i am a student class");
	}
}
public class Test {
	static {
		System.out.println("i am a test class");
	}

	public static void main(String[] args) {
		System.out.println("hello");
		Student s1 = new Student();

	}

}
