FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /workspace/app

COPY pom.xml settings.xml ./
COPY src src

RUN curl -sSI https://maven-central.storage-download.googleapis.com/maven2/org/springframework/boot/spring-boot-starter-parent/4.1.1/spring-boot-starter-parent-4.1.1.pom | head -n 5 || true

RUN mvn -s settings.xml -U clean package -DskipTests

RUN mkdir -p target/dependency && (cd target/dependency; jar -xf ../*.jar)

FROM eclipse-temurin:17-jre

WORKDIR /app

COPY --from=build /workspace/app/target/*.jar app.jar

ENTRYPOINT ["java", "-jar", "app.jar"]